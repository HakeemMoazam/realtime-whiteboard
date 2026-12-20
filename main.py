from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()
clients = []

@app.websocket("/ws")
async def board_handler(ws: WebSocket):
    await ws.accept()
    clients.append(ws)
    print(f"connected ({len(clients)} total)")
    try:
        while True:
            data = await ws.receive_text()
            for client in clients:
                if client is not ws:
                    await client.send_text(data)
    except WebSocketDisconnect:
        clients.remove(ws)
        print(f"disconnected ({len(clients)} left)")