# Changelog

[🌐 Читать на русском (Russian version)](CHANGELOG.md)

All notable changes to Synchro Nova are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.5.0-beta] - 2026-11-14

### Added
- **Autonomous hardware FPS benchmarker (`benchmarks/fps_benchmarker.ps1`)**: dedicated script to autonomously benchmark framerates, 1% low, 99th percentile frametime jitter, and rendering stability with Synchro Nova active vs disabled.
- **Adaptive refresh rate sync**: automatically adapts UI rendering to the user's primary monitor refresh rate (`EnumDisplaySettingsW` from 60 to 360+ Hz) with ultra-smooth animations and zero impact on competitive gaming FPS.
- **Direct numeric input**: clicking any slider value badge (`200%`, `100%`, `-1 deg`) enables an inline input field to enter precise values via keyboard. Supports Enter to commit and Escape to cancel.
- **Dual-layer Windows autostart**: HKCU Run registry entry combined with a Task Scheduler task for elevated runs to bypass UAC prompts cleanly.
- **Silent background startup**: supported `--autostart` and `--minimized` flags to initialize silently in the tray without window flash.
- **Accessibility & focus**: improved keyboard navigation, `:focus-visible` styling, and control affordance across all settings.

### Fixed
- **Authentic AMD GPU brand logo**:
  - Replaced the broken generic geometric placeholder with the official AMD corporate logotype and chevron arrow mark.
  - In the Black Holo toggle card and device characteristics, the AMD GPU icon now renders in authentic AMD Red with correct aspect ratio and subtle glow.
- **Startup splash freeze (infinite "Checking for updates...") and key skip responsiveness**:
  - Integrated standalone early execution script `early-splash.js` in `index.html`, capturing user skip interactions before heavy deferred module evaluation.
  - Added `tabindex="0"` to the splash screen alongside immediate `window.focus()` and `splash.focus()` calls, ensuring WebView2 receives input focus and dismisses the splash instantly upon pressing any key (`Esc`, `Space`, `Enter`, etc.) or clicking from the very first frame.
  - Applied a strict 2000ms client-side timeout (`Promise.race`) on startup update checking: offline, throttled (HTTP 403), or slow GitHub API connections never stall the user on "Checking for updates...", gracefully fading out the splash and continuing non-blockingly in the background.
  - Optimized Rust native `curl` timeouts (`--connect-timeout 4`, `--max-time 6` for release info and 3/5s for SHA manifests), eliminating worker thread starvation on network faults.
  - Reduced splash safety timeout from 7 seconds to 3 seconds.
- **Mouse wheel scroll freeze loop (0.5s freeze)**: resolved root cause resize event recursion (`window.dispatchEvent("resize")`) and native focus loops on window restore from tray. Mouse wheel scrolling now operates smoothly, freely, and continuously on all pages, panels, and modals.
- **Language dropdown synchronization (two-click bug)**: invalidated stale template cache in layout router; language changes now take effect immediately on the first click.
- **Security hardening & path traversal fix**: sanitized updater staging directory generation (`get_staging_dir`) against special characters and relative path traversal sequences.
- **Folder explorer launcher**: stripped `\\?\` extended-length UNC prefixes before dispatching to `ShellExecuteW`, fixing "Failed to open folder" on backups and configs.
- **Log rotation reliability**: secured `tweaks_audit.log` rotation on NTFS by proactively unlinking stale backup log files.
- **IPC communication verification**: strictly verified `b"SHOW"` token on the single instance named pipe `\\.\pipe\SynchroNovaInstancePipe`.
- **Cumulative Layout Shift (CLS)**: applied `scrollbar-gutter: stable;` across all scrollable containers to eliminate layout jumping.
- **RTL localization polish**: refined alignment of toggles, cards, inputs, and sub-navigation links when right-to-left direction is active for Arabic.
- **Updater check logic**: strict SemVer comparison now prevents redundant re-downloads of the installed version and eliminates artificial release download counter inflation.
- **Update payload caching**: pre-existing staged binaries matching the verified SHA-256 hash are reused without extra network calls.
- **Black Holo color balance**: updated color matrix coefficients to photometric Rec.709 standard, eliminating green tint on bright surfaces.
- **Process execution stability**: eliminated pipe buffer deadlock risks in command runners and added reliable watchdog timeouts.
- **Rust code hardening**: fixed all compiler and Clippy warnings (`collapsible_if`) with zero diagnostics under `-D warnings`.

### Changed
- **Binary size optimization**: converted preview assets to high-efficiency WebP and tuned release profiles (LTO `fat`, `opt-level = "z"`, `strip = true`), reducing the binary footprint to ~4.8 MB.
- **Event-driven monitoring**: replaced polling loops in fullscreen detection with Win32 event hooks.

---

## [2.4.0] - 2026-10-26

### Added
- **Seasonal Themes Engine**: Dynamic seasonal themes (Winter, Spring, Summer, Autumn) with automatic calendar detection and manual selection in Settings.
- **macOS Traffic Lights**: Optional window control buttons styled after macOS traffic lights.
- **Sidebar Sub-Navigation**: Smooth-scrolling sub-links under active tabs with dynamic Scroll Spy tracking.
- **1-Click First Bind Creation**: Direct creation button when keybind list is empty.
- **Interactive Documentation**: Direct links to GitDiagram architecture and DeepWiki.

---

### Performance & Resource Optimization
- **Zero-Footprint System Tray Lifecycle**:
  - Full teardown of WebView2 runtime and working sets when minimized to tray.
  - Background memory consumption reduced from ~130 MB to ~11 MB total (~2 MB for the primary `synchro.exe` host process).
- **Binary Fast-Boot Disk Cache (< 5 ms Boot)**:
  - Compact binary cache for hardware topology and display profile (`bincode`).
  - Instant direct application of display LUT/gamma at `main()` entry before GUI initialization.
- **Runtime Optimization Flags**:
  - Disabled extraneous GPU compositing and JIT overhead in background tasks (`--disable-gpu-compositing`, `--jitless`).

### Interface & Quality of Life
- **Tooltip Streamlining**: removed redundant browser cursor popups over filter tiles and sliders.
- **Codebase & Documentation Refresh**: purged debugging comments and streamlined documentation.

---

## [2.3.3] - 2026-10-14

### Performance & Resource Optimization
- **Background CPU Minimization**:
  - System integrity audit caching with 120s TTL to prevent background process churn.
  - Short-term TTL caching for game detection to eliminate repeated process snapshotting.
  - Registry inspection optimizations during tweak status evaluation.
  - Background monitoring pauses when window is hidden.
- **Release Build Optimization**:
  - Enabled thin LTO and `opt-level = 3` for maximum execution speed.
  - Omitted release overflow checks to streamline binary hot paths.

### Fixed
- **Filter Tab Layout Shift**: stabilized button geometry when toggling active color profiles.
- **Localization**: completed UI translations across preview modes and color toggles.
- **Audit Refresh**: immediate cache invalidation when triggering manual integrity checks.

---

## [2.3.2] - 2026-10-13

### Added
- Comprehensive **Anti-Cheat & EAC Safe Guard** engine: verified safe for Easy Anti-Cheat, BattlEye, Vanguard, and Ricochet.
- Automated system integrity auditing (checking `testsigning`, `debug`, `nointegritychecks`, game IFEO hijackings, and vulnerable driver blocklists).
- 1-click Anti-Cheat integrity recovery tool to proactively prevent kicks and bans in EAC games.
- Real-time Game Shield: automatically silences background process checks and memory trimming during active game sessions.
- Complete localization for the tweaks catalog across all 22 supported languages (group headings, impact ratings, safety badges, descriptions).
- Full translation support for driver and hardware categories on the characteristics page.
- Native translations for "Day", "Night", "Holo" display modes and the "Black Holo" enhancement toggle across all locales.
- Multilingual toast notifications for screenshot triggers, clipboard clearing, profile resets, and system alerts.

### Fixed
- Fixed critical display adapter class GUID bug in `apply_gpu_adaptive_power` and revert logic (replaced Network GUID with Display Adapter GUID `{4d36e968-e325-11ce-bfc1-08002be10318}`).
- Hardened `delete_tree` registry methods against root Windows hive corruption.
- Hardened process trimming to prevent opening handles to game or anti-cheat processes.
- Fixed UI thread hangs and stutter when navigating away from the tweaks page and toggling keybind sidebar items.
- Removed synchronous aggressive working set memory trimming (`EmptyWorkingSet`) that stalled rendering pipelines.
- Added CSS containment (`contain: layout style`, `will-change`) for instant layout recalculation during sidebar transitions.

---

## [2.3.1] - 2026-10-11

### Added
- Automatic Windows system language detection on first boot (Russian or English).
- Custom scrollable language dropdown menu supporting all 22 languages with native display names.
- Expanded i18n dictionaries and graceful English fallback for all 22 supported locales.
- DeepWiki documentation and interactive GitDiagram architecture diagram in README.

### Fixed
- Fixed Rust backend state sanitizer resetting selected languages back to default.
- Added click-outside and Escape key dismissal for the language dropdown menu.

---

## [2.3.0] - 2026-10-04

### Added
- Real driver freshness checks for display adapters (NVIDIA, AMD, Intel) and system hardware (chipsets, Realtek audio, network cards).
- Accurate available version badges and direct official download links for all supported vendors.
- Native Win32 `RegisterHotKey` global message pump for instantaneous hotkey responsiveness.
- New startup splash animation and Rust-themed brand identity lockup.
- Settings toggle to disable UI and splash animations.

### Fixed
- Fixed application icon resolution in Windows taskbar and system notification area.
- Fixed Common-Controls 6.0 TaskDialogIndirect manifest integration under MinGW GCC.
- Isolated asynchronous background driver scanning with zero UI thread contention.

---

## [2.2.4 (fix)] - 2026-09-27

### Fixed
- Black Holosight toggle switch behavior: knob state now reliably reflects active LUT status upon activation.
- Preserved and restored Windows System Restore Point creation frequency policy upon fallback.
- Eliminated redundant frontend action delay.

### Performance & Core
- Replaced custom SHA-256 routines with standard `sha2` (v0.10) crate.
- Enabled Link-Time Optimization (`lto = true`) and binary size optimization (`opt-level = "z"`), cutting executable size in half (to 6.8 MB).
- Codebase refactoring: removed dead tweak handlers, streamlined event dispatch logic, and deduplicated WebView2 initialization arguments.

---

## [2.2.4] - 2026-09-26

### Added
- Original hardware GPU vendor indicator (NVIDIA / AMD) dynamically rendered next to the Black Holo toggle switch.
- Modal window attachment (`HWND`) for UAC administrator elevation dialogs via `ShellExecuteExW`.
- Automatic page routing (`--navigate-to tweaks`) to seamlessly restore the active view following an elevated restart.
- Process tree Job Object breakaway flags (`JOB_OBJECT_LIMIT_BREAKAWAY_OK` & `SILENT_BREAKAWAY`) for unhindered WebView2 sandbox lifecycle.

### Fixed
- Application launch failure caused by orphaned single-instance mutex locks when no visible desktop window exists.
- Self-termination issue during elevation requests where parent and child processes closed simultaneously.
- Black Holosight toggle knob sliding animation and optimistic UI responsiveness.
- Isolated WebView2 browser data directory (`EBWebView_Admin`) for elevated instances to eliminate SQLite file contention and Windows integrity level mismatches.
- Removed obsolete keyboard shortcut labeling and redundant hint text.

---

## [2.2.3] - 2026-09-24

### Added
- Tweak page blur effect and interaction lock when running without administrator privileges.
- Persistent administrator elevation notification banner with 1-click UAC restart.
- Multi-monitor support for saturated screenshot capture based on active window and cursor position.
- Dynamic localization for system tray context menu (RU/EN).

### Security
- Pre-execution elevation checks for privileged tweak application and rollback commands.
- Streaming SHA-256 integrity verification against release checksums prior to applying updates.
- PE signature header verification before executing downloaded update packages.

### Fixed
- Mutual exclusion deadlock during elevated restart sequence.
- Desktop color ramp restoration on application exit and system shutdown.

---

## [2.2.2] - 2026-09-23

### Added
- Integrated background updater with GitHub release discovery and progress tracking.
- EAC-safe desktop screenshot capture with embedded vibrance processing.

### Fixed
- Progress reporting edge cases in download stream handler.
- Sizing and alignment of manual download indicator in updater modal.

---

## [2.2.1] - 2026-09-22

### Security
- In-process Authenticode verification via `WinVerifyTrust` for loaded runtime libraries.
- Hardened Tauri custom asset protocol scope to prevent unauthorized directory traversal.
- Enabled Data Execution Prevention (DEP) and restricted DLL search path mode at startup.

---

## [2.2.0] - 2026-09-22

### Changed
- Refactored monolithic backend into domain-driven modules (`app`, `domain`, `infra`, `platform`, `commands`).
- Enforced strict module boundaries and reduced source file complexity.

---

## [2.1.0] - 2026-09-21

### Added
- System Restore Point integration via `SRSetRestorePointW` and PowerShell fallback before applying tweaks.
- Deep uninstaller in NSIS package removing configuration, cache, and registry keys.
- Adaptive luminance contrast algorithm for custom RGB accent selection.

### Fixed
- Window initialization crash (`0xC00000FD`) caused by recursive position updates on frameless window.
- White border artifacts by removing native DWM window shadow and managing border color attributes.
- Standalone portable execution by bundling and dynamically loading `WebView2Loader.dll`.

---

## [2.0.0] - 2026-09-20

### Added
- Event-driven thread synchronization using condition variables to achieve 0% idle CPU usage.
- Graceful process termination with atomic shutdown signaling.
- Black Holo dynamic range mode for enhanced shadow visibility.
- Rust game configuration optimizer for input latency reduction.

### Changed
- Isolated WebView2 user data directory and optimized browser process flags.
- Memory working set compaction reducing idle footprint to ~2 MB RAM.

---

## [0.1.1] - 2026-09-19

### Fixed
- UI responsiveness during tweak execution using protected async blocks.
- Localization coverage across all display presets.
- Input field reset behavior after configuration saves.

---

## [0.1.0] - 2026-09-17

### Added
- Initial release with hardware LUT display calibration.
- Core system tweaks engine with automated `.reg` snapshot backups and 1-click rollback.
- Hardware telemetry for CPU and memory via Windows PDH.
- GPU and driver information inspector.
- Game library detection for Steam and Epic Games.
