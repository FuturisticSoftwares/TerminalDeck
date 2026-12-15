# TerminalDeck

![TerminalDeck Social Preview](assets/image-assets/og-social-preview.png)

**Official Repository:** <https://github.com/FuturisticSoftwares/TerminalDeck>  
**Organization:** FuturisticSoftwares (`Team White Hat`)  
**Founder & Owner:** Cabin Castle (`PinoyUnknown`)

## Included Demo Media, Store Assets & HUD Icons
- **Store Banner & Preview:** `assets/store-assets/store-banner.png`
- **HD Demo Video (MP4):** `assets/demo/terminaldeck-demo.mp4`
- **Brand Logo (SVG + PNGs):** `assets/icons-logos/logo-terminaldeck.svg` & `assets/icons-logos/logo-terminaldeck-512.png`
- **CLI HUD Icons (SVG + PNG):** `assets/icons-logos/hud-svg/` & `assets/icons-logos/hud-png/`

## Overview
**TerminalDeck** is the core modular agentic command-deck runtime for **FS-OS // CYBERDECK**. It provides a cross-platform Node.js CLI & local telemetry bridge for executing PowerShell 7 / bash / Python / npm / Git commands, inspecting hardware telemetry (per-core CPU, memory, NICs), and exposing structured JSON events for **TerminalDeck-WebUI**, **TerminalDeck-Python**, and **CyberDeckOS**.

## Architecture
- `src/index.mjs` — Zero-dependency Node.js core CLI & live system telemetry collector (`sysinfo`, `net`, `exec`).
- `package.json` — Standalone ES Module manifest ready to publish or sync to `https://github.com/FuturisticSoftwares/TerminalDeck`.

## Quick Start
```bash
cd TerminalDeck
node src/index.mjs sysinfo
node src/index.mjs net
```

## Security Posture
- Loopback-first design (`127.0.0.1` only when bridging to web UIs).
- Zero hardcoded credentials or secret tokens.
- Compatible with Windows PowerShell 7, Linux bash/zsh, and Debian KDE (`CyberDeckOS`).
