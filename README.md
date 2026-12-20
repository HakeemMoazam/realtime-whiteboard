# Realtime Whiteboard

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![WebSockets](https://img.shields.io/badge/WebSockets-Live-blue?style=flat-square)
![HTML5 Canvas](https://img.shields.io/badge/HTML5_Canvas-E34F26?style=flat-square&logo=html5&logoColor=white)

A real-time collaborative whiteboard built with FastAPI, WebSockets, and HTML5 Canvas. Draw or clear on one tab and it syncs live across the others.

## How It Works

```text
  [ Tab 1 ] ──(JSON over WS)──► [ FastAPI Relay ] ──► [ Tab 2 ]
     ▲                                  │                 │
     └────────────────◄─────────────────┴─────────────────┘