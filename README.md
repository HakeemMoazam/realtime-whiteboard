# Realtime Whiteboard

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![WebSockets](https://img.shields.io/badge/WebSockets-Live-blue?style=flat-square)
![HTML5 Canvas](https://img.shields.io/badge/HTML5_Canvas-E34F26?style=flat-square&logo=html5&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

A real-time collaborative whiteboard built from scratch with **FastAPI**, **WebSockets**, and **HTML5 Canvas**. Draw, change brush size or color, or clear the canvas in one tab and every other connected tab updates instantly.

## Features

- **Live multi-tab sync** over a persistent WebSocket connection (`/ws`)
- **Custom brush controls** — color picker and brush size slider
- **Synchronized clear** — wiping the board clears it for all connected clients
- **Lightweight stack** — zero frontend frameworks, pure HTML/CSS/JS + FastAPI

## How It Works

```text
  [ Tab 1 ] ──(JSON over WS)──► [ FastAPI Relay ] ──► [ Tab 2 ]
     ▲                                  │                 │
     └────────────────◄─────────────────┴─────────────────┘