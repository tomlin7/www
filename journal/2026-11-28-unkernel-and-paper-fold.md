---
title: Bringing Linux into the Browser with unkernel
date: 2026-11-28
description: Notes on setting up WebAssembly Linux 7.x, kwemu, and crafting a paper-fold corner shortcut.
tags: [wasm, linux, devtools]
---

Recently started experimenting with **[unkernel](https://github.com/pithings/unkernel)** by Pooya Parsa.

It compiles a full Linux 7.x kernel straight into WebAssembly with an arm64 emulator (`kwemu`) and MMU support. Unlike QEMU emulating an entire machine, the kernel itself runs as native Wasm instructions.

### What stands out:
- Reaches `/init` in ~70ms.
- Boots into Alpine Linux in less than a second inside the browser.
- Uses `JSPI` / WebAssembly stack switching to tie into the event loop.
- Supports Wayland (`wland`) and guest OpenGL through Mesa and WebGL2.

Added an instance directly accessible via the top-right paper fold on the site. Clicking it drops straight into a live shell.
