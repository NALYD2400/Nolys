use super::{sources, Action, Config, Snapshot, Store};
use tauri::{AppHandle, Manager, WebviewWindow};

fn authorize(window: &WebviewWindow) -> Result<(), String> {
    if window.label() == crate::island::LABEL {
        Ok(())
    } else {
        Err("Cette fenêtre ne peut pas piloter la capture.".into())
    }
}

/// Ouvre les sélecteurs sur un thread neuf (COM STA), comme dans la bibliothèque et Fichiers,
/// pour éviter un échec silencieux (`RPC_E_CHANGED_MODE`) sur les threads du pool bloquant.
fn pick<T: Send + 'static>(
    job: impl FnOnce() -> Option<T> + Send + 'static,
) -> Result<Option<T>, String> {
    std::thread::spawn(job)
        .join()
        .map_err(|_| "Le sélecteur de fichiers s’est fermé de façon inattendue.".to_string())
}

#[tauri::command]
pub fn replay_snapshot(app: AppHandle, window: WebviewWindow) -> Result<Snapshot, String> {
    authorize(&window)?;
    Ok(app.state::<Store>().snapshot())
}
#[tauri::command]
pub async fn replay_sources(window: WebviewWindow) -> Result<Vec<sources::Source>, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(sources::list)
        .await
        .map_err(|e| e.to_string())
}
#[tauri::command]
pub async fn replay_configure(
    app: AppHandle,
    window: WebviewWindow,
    config: Config,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || app.state::<Store>().configure(config))
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_action(
    app: AppHandle,
    window: WebviewWindow,
    action: String,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        perform(&app, &action)?;
        Ok(app.state::<Store>().snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}
pub fn perform(app: &AppHandle, action: &str) -> Result<(), String> {
    let store = app.state::<Store>();
    match action {
        "dismiss" => {
            let mut state = store.shared.state.lock();
            state.error = None;
            state.notice = None;
        }
        "start" => store.start(false)?,
        "record" => store.start(true)?,
        "save" => store.submit(Action::Save)?,
        "record-stop" => store.submit(Action::RecordStop)?,
        "stop" => store.stop(),
        "toggle-record" => {
            if store.snapshot().recording {
                store.submit(Action::RecordStop)?;
            } else {
                store.start(true)?;
            }
        }
        "toggle-replay" => {
            if matches!(
                store.snapshot().phase.as_str(),
                "starting" | "buffering" | "stopping"
            ) {
                store.stop();
            } else {
                store.start(false)?;
            }
        }
        _ => return Err("Commande Replay inconnue.".into()),
    }
    store.shared.notify();
    Ok(())
}
#[tauri::command]
pub async fn replay_pick(window: WebviewWindow, kind: String) -> Result<Option<String>, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let path = match kind.as_str() {
            "engine" => pick(move || {
                rfd::FileDialog::new()
                    .set_parent(&window)
                    .set_title("Choisir le moteur FFmpeg")
                    .add_filter("FFmpeg", &["exe"])
                    .pick_file()
            })?,
            "folder" => pick(move || {
                rfd::FileDialog::new()
                    .set_parent(&window)
                    .set_title("Dossier des replays et enregistrements")
                    .pick_folder()
            })?,
            _ => return Err("Sélecteur inconnu.".into()),
        };
        Ok(path.map(|p| p.to_string_lossy().into()))
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_reveal(
    app: AppHandle,
    window: WebviewWindow,
    id: Option<String>,
    recovery: Option<bool>,
) -> Result<(), String> {
    authorize(&window)?;
    let path = if recovery == Some(true) {
        app.state::<Store>().recovery()
    } else if let Some(id) = id {
        app.state::<Store>().clip_path(&id)?
    } else {
        app.state::<Store>().folder()
    };
    if !path.is_file() {
        std::fs::create_dir_all(&path).map_err(|e| e.to_string())?;
    }
    let (tx, rx) = tokio::sync::oneshot::channel();
    app.run_on_main_thread(move || {
        let _ = tx.send(crate::files::drag::reveal(&path));
    })
    .map_err(|e| e.to_string())?;
    rx.await
        .map_err(|_| "L’Explorateur ne répond pas.".to_string())?
}
#[tauri::command]
pub async fn replay_play(app: AppHandle, window: WebviewWindow, id: String) -> Result<(), String> {
    authorize(&window)?;
    let path = app.state::<Store>().clip_path(&id)?;
    let opened = tauri::async_runtime::spawn_blocking(move || {
        crate::platform::system::shell_open(&path.to_string_lossy())
    })
    .await
    .map_err(|e| e.to_string())?;
    if !opened {
        return Err("Impossible d’ouvrir ce clip dans un autre lecteur.".into());
    }
    Ok(())
}

#[tauri::command]
pub fn replay_media(app: AppHandle, window: WebviewWindow, id: String) -> Result<String, String> {
    authorize(&window)?;
    let path = app.state::<Store>().clip_path(&id)?;
    app.asset_protocol_scope()
        .allow_file(&path)
        .map_err(|e| e.to_string())?;
    Ok(path.to_string_lossy().into_owned())
}

#[tauri::command]
pub async fn replay_thumbnail(
    app: AppHandle,
    window: WebviewWindow,
    id: String,
) -> Result<String, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let path = app.state::<Store>().thumbnail(&id)?;
        app.asset_protocol_scope()
            .allow_file(&path)
            .map_err(|e| e.to_string())?;
        Ok(path.to_string_lossy().into_owned())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn replay_rename(
    app: AppHandle,
    window: WebviewWindow,
    id: String,
    name: String,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let store = app.state::<Store>();
        let result = store.rename_clip(&id, &name);
        store.shared.notify();
        result?;
        Ok(store.snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn replay_delete(
    app: AppHandle,
    window: WebviewWindow,
    id: String,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    let owner = window.hwnd().map_err(|e| e.to_string())?.0 as usize;
    tauri::async_runtime::spawn_blocking(move || {
        let store = app.state::<Store>();
        store.delete_clip(&id, |path| super::recycle::recycle(path, owner))?;
        store.shared.notify();
        Ok(store.snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn replay_reindex(app: AppHandle, window: WebviewWindow) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let store = app.state::<Store>();
        store.reindex()?;
        store.shared.notify();
        Ok(store.snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_relocate(
    app: AppHandle,
    window: WebviewWindow,
    id: String,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let store = app.state::<Store>();
        if let Some(path) = pick(move || {
            rfd::FileDialog::new()
                .set_parent(&window)
                .set_title("Retrouver ce clip déplacé")
                .add_filter("Vidéo MP4", &["mp4"])
                .pick_file()
        })? {
            store.relocate(&id, path)?;
        }
        store.shared.notify();
        Ok(store.snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_recovery_list(
    app: AppHandle,
    window: WebviewWindow,
) -> Result<Vec<super::recovery::RecoveryFile>, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || app.state::<Store>().recovery_list())
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_recover(
    app: AppHandle,
    window: WebviewWindow,
    id: String,
) -> Result<Snapshot, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || {
        let store = app.state::<Store>();
        store.recover(&id)?;
        store.shared.notify();
        Ok(store.snapshot())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_cache(
    app: AppHandle,
    window: WebviewWindow,
    clear: bool,
) -> Result<super::thumbnail::CacheUsage, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || app.state::<Store>().cache_usage(clear))
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
pub async fn replay_preflight(
    app: AppHandle,
    window: WebviewWindow,
    kind: String,
    config: Config,
) -> Result<serde_json::Value, String> {
    authorize(&window)?;
    tauri::async_runtime::spawn_blocking(move || match kind.as_str() {
        "preview" => app
            .state::<Store>()
            .preview(config)
            .map(serde_json::Value::String),
        "audio" => {
            serde_json::to_value(super::preflight::audio(&config)?).map_err(|e| e.to_string())
        }
        _ => Err("Vérification inconnue.".into()),
    })
    .await
    .map_err(|e| e.to_string())?
}
