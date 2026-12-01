import type { DynamicIsland } from '../island/dynamic-island/DynamicIsland.js';

export {};

declare global {
  interface Window {
    __TAURI__?: {
      core?: {
        invoke?: <T = any>(cmd: string, args?: Record<string, any>) => Promise<T>;
        convertFileSrc?: (filePath: string, protocol?: string) => string;
      };
      event?: {
        listen?: <T = any>(
          event: string,
          handler: (event: { payload: T }) => void
        ) => Promise<() => void>;
      };
      window?: {
        getCurrentWindow?: () => {
          startDragging?: () => Promise<void>;
        };
      };
      webviewWindow?: {
        getCurrentWebviewWindow?: () => {
          startDragging?: () => Promise<void>;
          minimize?: () => Promise<void>;
          listen?: <T = any>(
            event: string,
            handler: (event: { payload: T }) => void
          ) => Promise<() => void>;
        };
      };
    };
    __NOLYS_VIEWPORT__?: {
      width?: number;
      height?: number;
      offsetX?: number;
      offsetY?: number;
      islandWidth?: number;
      islandHeight?: number;
      [key: string]: any;
    };
    __NOLYS_UI_SETTINGS__?: Record<string, string>;
    __NOLYS_DETACHED_SETTINGS__?: {
      page?: string;
      position: { x: number; y: number };
      size: { width: number; height: number };
    };
    webkitAudioContext?: typeof AudioContext;
    island?: DynamicIsland;
    wm?: any;
    spotifyControl?: (action: string) => Promise<void> | void;
  }

  interface Navigator {
    getBattery?: () => Promise<{ level: number; charging: boolean }>;
  }

  interface CSSStyleDeclaration {
    webkitAppRegion?: string;
    cornerShape?: string;
  }
}

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}

declare module '../island/dynamic-island/DynamicIsland.js' {
  interface DynamicIsland {
    // Etat principal et sous-vues
    el: HTMLElement;
    content: HTMLElement;
    mode: string;
    isExpanded: boolean;
    isPlaying: boolean;
    musicData: any;
    notificationData: any;
    isContextMenuOpen: boolean;
    localPlayer?: any;
    statsInterval: any;
    notifTimeout: any;
    transitionState: any;
    _layoutConfig: any;
    _layoutEditMode: boolean;
    _layoutPreview: boolean;
    _layoutFinishing: boolean;
    _pendingLayoutScale: any;
    _islandConfig: any;
    _fitCache: Record<string, number>;
    _mediaFit: { mode: string; key: string; height: number } | null;
    _windowHidden: boolean;
    _compactActivityKind: string | null;
    _controlCleanup: (() => void) | null;
    _controlSliderCleanup: (() => void) | null;
    _contextMenuCloseHandler: ((event: MouseEvent) => void) | null;
    _timers: any;
    _timerPresets: number[];
    _timerResume: (() => void) | null;
    _timerSatellite: HTMLElement | null;
    _replaySatellite: HTMLElement | null;
    _replayController: any;
    _replayHost: HTMLElement | null;
    _filesController: any;
    _filesHost: HTMLElement | null;
    _filesReturnState: any;
    _historyController: any;
    _historyHost: HTMLElement | null;
    _historySavedState: any;
    _libraryController: any;
    _libraryHost: HTMLElement | null;
    _librarySavedState: any;
    _settingsController: any;
    _settingsHost: HTMLElement | null;
    _settingsPage: any;
    _halo: HTMLElement | null;
    _micSheet: HTMLElement | null;
    _maxFps: number;
    _pacedAnimations: Map<Animation, { origin: number }>;
    _gpuAnimations: WeakSet<Animation>;
    _pacerTimer: any;
    _pacerRaf: any;
    _pacerLastTick: number;
    _pacerLastScan: number;
    _vizCanvas: HTMLCanvasElement | null;
    _networkPending: boolean;
    _networkAvailable: boolean;
    _networkRequestedAt: number;
    _networkToken: number;
    networkState: any;
    musicHistory: any[];
    micConfig: any;
    micStatus: any;
    audioSessions: any[];
    timerMode: any;
    timerValue: any;
    timerPreset: any;
    isTimerRunning: boolean;

    // Mixins (DynamicIsland.prototype)
    initEvents(): void;
    showContextMenu(x: number, y: number): void;
    closeContextMenu(options?: { restoreFocus?: boolean }): void;
    updateScrubPosition(e: MouseEvent): void;
    initFiles(): void;
    openFiles(): void;
    renderFiles(): void;
    closeFiles(): void;
    leaveFiles(): void;
    filesNotify(text: string): void;
    renderIdle(): void;
    getCompactActivity(): any;
    updateCompactActivity(activity: any): void;
    syncCompactActivity(): void;
    openCompactActivity(): void;
    fitIdleToTitle(): void;
    preloadMediaArt(artUrl: string, onReady?: () => void): void;
    getStableDisplayArt(data: any): string;
    updateControlCenterCover(artUrl: string): void;
    applyCoverTheme(): void;
    restorePresetTheme(): void;
    getPlayerCoverOpacity(): number;
    syncCoverReadability(): void;
    syncGlobalCoverAesthetics(): void;
    sizeModuleMenu(): void;
    renderMenu(): void;
    refreshMicView(): void;
    renderMicMonitor(): void;
    bindMicView(view: any): void;
    bindMicDrag(element: any, update: any): void;
    isGlassControlsEnabled(): boolean;
    hasGlassSurfaces(): boolean;
    releaseGlassControls(): void;
    syncGlassControls(): void;
    fittedHeight(mode: string): number | null;
    applyFittedHeight(host: HTMLElement, mode: string): void;
    fitToContent(host: HTMLElement, mode: string, expanded: boolean, max: number): void;
    openLibrary(): void;
    renderLibrary(): void;
    leaveLibrary(): void;
    renderMusicSearch(): void;
    openMusicSearchPanel(query?: string, providerOverride?: any): void;
    openMusicSearch(query: string, providerOverride?: any): void;
    initGlowHalo(): void;
    syncGlowHalo(): void;
    setWindowHidden(hidden: boolean): void;
    updateGlowBreath(): void;
    shareGlowBreathFrame(): void;
    initFramePacer(): void;
    setMaxFps(fps: any): void;
    _scanPacedAnimations(): void;
    _startFramePacer(): void;
    _tickPacedAnimations(): void;
    startMainLoop(): void;
    getMediaPollDelay(): number;
    startProgressSmoothLoop(): void;
    getProgressSmoothDelay(): number;
    stopMainLoop(): void;
    onSecondTick(): void;
    renderControl(): void;
    syncMicTile(): void;
    fillWeatherCard(): void;
    renderMusic(): void;
    setupTitleMarquee(): void;
    initMicMonitor(): void;
    disarmMicSatellite(): void;
    toggleMicMonitor(force?: boolean): void;
    applyMicStatus(status: any): void;
    positionMicSatellite(): void;
    syncSatelliteTheme(): void;
    syncMicActivity(): void;
    startMicLoop(): void;
    stopMicLoop(): void;
    paintMicLevels(status: any): void;
    setMicMonitor(patch: Record<string, any>): void;
    renderNotification(): void;
    clearNotification(): void;
    showNotification(title: string, message: string, icon?: string): void;
    startNotificationTimeout(): void;
    expandNotification(): void;
    dismissNotification(): void;
    initReplay(): void;
    replayFitKey(): string;
    syncReplaySatellite(): void;
    openReplay(): void;
    renderReplay(): void;
    leaveReplay(): void;
    openSettings(page?: string, options?: { instant?: boolean }): void;
    onSettingsWindowOpened(): void;
    onSettingsWindowClosed(page?: string): void;
    previewDetachedSettings(page: string): void;
    toggleSettings(): void;
    renderSettings(): void;
    leaveSettings(): void;
    loadMusicHistory(): any[];
    saveMusicHistory(): void;
    compressHistoryCover(coverUrl: string): Promise<string>;
    getProviderFromHistoryItem(item?: any): string;
    getHistoryQuery(item?: any): string;
    isCurrentHistoryItem(item?: any): boolean;
    openHistoryTrack(item: any, mode?: string): void;
    isHistoryFavorite(item: any): boolean;
    toggleHistoryFavorite(item: any): Promise<void>;
    removeHistoryItem(key: string): void;
    clearMusicHistory(): void;
    isCurrentMusicFavorite(): boolean;
    toggleCurrentMusicFavorite(): Promise<void>;
    historyStore(): any;
    renderMusicHistory(): void;
    leaveMusicHistory(): void;
    renderStats(stats: any): void;
    renderNetwork(): void;
    refreshNetwork(): void;
    leaveNetwork(): void;
    parseTimerDuration(text: string): any;
    initTimerState(): void;
    persistTimers(): void;
    tickTimers(): void;
    syncTimerSize(): void;
    renderTimer(): void;
    updateTimerDisplay(): void;
    setTimerMode(mode: string): void;
    setTimerPreset(seconds: number): void;
    applyTimerDuration(): void;
    toggleTimer(): void;
    resetTimer(): void;
    editTimerPreset(index: number): void;
    initTimerSatellite(): void;
    syncTimerSatellite(): void;
    onCountdownDone(timers: any): void;
    updateMusic(data: any): void;
    updateMediaState(): Promise<void>;
    updatePlaybackVisualState(isPlaying: boolean): void;
    updateProgressVisual(progress: number, duration?: number): void;
    applyOptimisticPlaybackState(nextPlaying: boolean, holdMs?: number): void;
    clearOptimisticPlaybackState(): void;
    getEstimatedMediaProgress(): number;
    cancelTransition(): void;
    capsuleSnapshot(): any;
    commitCapsule(next: any): void;
    followCapsule(intent: any): void;
    toggleExpand(): void;
    collapseIsland(options?: { force?: boolean }): void;
    returnToMusicIdle(): void;
    openExpandedMode(mode: string): void;
    runInternalShortcut(command: string): boolean;
    setMode(mode: string, options?: { page?: string; expand?: boolean }): void;
    getIslandSizeClasses(): string[];
    getModeSizeClass(): string;
    renderContent(): void;
    applyWindowViewport(viewport: any): void;
    syncWindowViewport(): void;
    applyLayoutConfig(layout: any): void;
    updateLayoutScaleLabel(): void;
    stepLayoutScale(direction: number): void;
    paintLayoutScale(scale: number, animate?: boolean): void;
    layoutViewport(): any;
    freezeLayoutToolbar(): void;
    releaseLayoutToolbar(force?: boolean): void;
    anchorLayoutToolbar(): void;
    bindLayoutDrag(): void;
    initLayoutEditToolbar(): void;
    getMotionLevel(): string;
    syncMotionPreference(): void;
    syncEcoMode(): void;
    setLayoutEditMode(enabled: boolean): void;
    toggleLayoutPreview(force?: boolean): void;
    setLayoutPreviewButton(on: boolean): void;
    syncPersistentSetting(): void;
    _startVisualizer(): void;
    syncVisualizerActivity(): void;
    getVizBarCount(): number;
    getVizWidth(barW: number): number;
    _updateVizCanvas(): void;
    updateSystemVolumeSlider(slider: any, value: any): void;
    adjustVolume(delta: number): void;
    showVolumeIndicator(vol: number): void;
    showIslandFeedback(message: string, icon?: string): void;
    clearIslandFeedback(): void;
    showAppVolumeIndicator(appName: string, volume: number): void;
    updateMixerUI(sessions: any): void;
    updateCompactMixerUI(sessions: any): void;
    compactMixerUnavailable(): void;
    renderMixer(): void;
    updateAudioSessions(): Promise<void>;
    loadAudioDevices(): Promise<void>;
    loadAudioInputDevices(): Promise<void>;
    toggleSessionMute(pid: number, mustMute: boolean): void;
    activateMenuEntry(entry: any): void;
    launchShortcut(cmd: string): void;
    updateCurrentMediaVolumeUI(grouped?: any): void;
    adjustCurrentMediaVolume(delta: number): void;
  }
}
