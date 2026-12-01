use std::sync::atomic::Ordering;
use std::time::Duration;

use serde::Deserialize;
use tauri::{
    AppHandle, Emitter, Manager, PhysicalPosition, PhysicalSize, WebviewUrl, WebviewWindow,
    WebviewWindowBuilder,
};

use crate::{state::AppState, ui_settings::Store};

pub const LABEL: &str = "settings";
type Point = PhysicalPosition<i32>;
type Result<T> = std::result::Result<T, String>;

#[derive(Deserialize)]
pub struct Anchor {
    x: f64,
    y: f64,
    width: f64,
    height: f64,
    pixel_ratio: f64,
}

fn point(x: f64, y: f64) -> Point {
    Point::new(x.round() as i32, y.round() as i32)
}

fn island_point(island: &WebviewWindow, x: f64, y: f64, ratio: f64) -> Result<Point> {
    let origin = island.inner_position().map_err(|error| error.to_string())?;
    Ok(point(
        origin.x as f64 + x * ratio,
        origin.y as f64 + y * ratio,
    ))
}

#[tauri::command]
pub async fn open_detached_settings(
    app: AppHandle,
    window: WebviewWindow,
    page: Option<String>,
    anchor: Option<Anchor>,
) -> Result<bool> {
    if window.label() != super::LABEL {
        return Err("Cette action est réservée à l’Island.".into());
    }
    if let Some(settings) = app.get_webview_window(LABEL) {
        if settings.is_visible().unwrap_or(false) {
            let _ = settings.unminimize();
            let _ = settings.set_focus();
            if let Some(page) = page {
                let _ = settings.emit_to(LABEL, "settings-window-page", page);
            }
        }
        return Ok(true);
    }
    let Some(anchor) = anchor else {
        return Ok(false);
    };
    let center = island_point(
        &window,
        anchor.x + anchor.width / 2.0,
        anchor.y + anchor.height.min(100.0) * 0.6,
        anchor.pixel_ratio,
    )?;
    let monitor = window
        .monitor_from_point(center.x as f64, center.y as f64)
        .ok()
        .flatten()
        .or_else(|| window.current_monitor().ok().flatten())
        .ok_or("Écran de l’Island introuvable.")?;
    let area = monitor.work_area();
    let scale = monitor.scale_factor();
    let margin = 12.0 * scale;
    let left = area.position.x as f64 + margin;
    let top = area.position.y as f64 + margin;
    let right = left + area.size.width as f64 - 2.0 * margin;
    let (x, y) = (center.x as f64, center.y as f64);
    let island_scale = app.state::<AppState>().layout.lock().scale;
    let clearance = 175.0 * scale * island_scale;
    let (space_left, space_right) = (x - clearance - left, right - x - clearance);
    let width = space_left
        .max(space_right)
        .clamp(530.0 * scale, 730.0 * scale)
        .min((right - left).max(1.0));
    let height = (600.0 * scale).min((area.size.height as f64 - 2.0 * margin).max(1.0));
    let max_x = (right - width).max(left);
    let max_y = (top + area.size.height as f64 - height - 2.0 * margin).max(top);
    let side = if space_right >= width || space_right >= space_left {
        (x + clearance).clamp(left, max_x)
    } else {
        (x - clearance - width).clamp(left, max_x)
    };
    let directly_below = y + 138.0 * scale <= max_y;
    let position = if directly_below {
        point((x - width / 2.0).clamp(left, max_x), y + 138.0 * scale)
    } else {
        point(side, (y + 48.0 * scale).clamp(top, max_y))
    };
    let size = PhysicalSize::new(width.round() as u32, height.round() as u32);
    let data = serde_json::json!({ "page": page, "position": position, "size": size });
    // Le profil WebView2 et l’origine sont les mêmes que dans l’Island. On réutilise
    // son localStorage déjà initialisé, sans réinjecter un instantané du disque.
    let mut builder =
        WebviewWindowBuilder::new(&app, LABEL, WebviewUrl::App("settings/index.html".into()))
            .title("Réglages de Nolys")
            .initialization_script(app.state::<Store>().init_script())
            .initialization_script(format!("window.__NOLYS_DETACHED_SETTINGS__={data};"))
            .position(position.x as f64 / scale, position.y as f64 / scale)
            .inner_size(width / scale, height / scale)
            .decorations(false)
            .transparent(true)
            .shadow(false)
            .resizable(true)
            .min_inner_size((width / scale).min(510.0), (height / scale).min(390.0))
            .focused(false)
            .visible(false)
            .disable_drag_drop_handler();
    if crate::isolated_dev() {
        builder = builder.data_directory(app.state::<AppState>().data_dir.join("webview"));
    }
    let settings = builder.build().map_err(|error| error.to_string())?;
    settings.on_window_event(move |event| {
        if matches!(event, tauri::WindowEvent::Destroyed) {
            let _ = app.emit_to(super::LABEL, "settings-window-closed", ());
        }
    });
    for _ in 0..120 {
        match settings.is_visible() {
            Ok(true) => return Ok(true),
            Ok(false) => tokio::time::sleep(Duration::from_millis(50)).await,
            Err(error) => return Err(error.to_string()),
        }
    }
    let _ = settings.destroy();
    Err("La fenêtre de réglages n’a pas fini de s’ouvrir.".into())
}

#[tauri::command]
pub async fn reveal_detached_settings(
    window: WebviewWindow,
    position: Point,
    size: PhysicalSize<u32>,
) -> Result<()> {
    if window.label() != LABEL {
        return Err("Fenêtre de réglages introuvable.".into());
    }
    window
        .set_position(position)
        .map_err(|error| error.to_string())?;
    window.set_size(size).map_err(|error| error.to_string())?;
    window.show().map_err(|error| error.to_string())?;
    let _ = window.emit_to(super::LABEL, "settings-window-opened", ());
    let _ = window.set_focus();
    Ok(())
}

#[tauri::command]
pub async fn close_detached_settings(window: WebviewWindow, page: Option<String>) -> Result<()> {
    if window.label() != LABEL {
        return Err("Fenêtre de réglages introuvable.".into());
    }
    let app = window.app_handle().clone();
    window.destroy().map_err(|error| error.to_string())?;
    if let Some(page) = page {
        if app
            .state::<AppState>()
            .layout_edit_mode
            .load(Ordering::SeqCst)
        {
            super::set_layout_edit_mode(&app, false);
        }
        super::focus_for_settings(&app);
        let _ = app.emit_to(super::LABEL, "settings-window-attached", page);
    }
    Ok(())
}
