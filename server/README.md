# Realtime Stock Dashboard — Server

WebSocket server that broadcasts simulated stock price updates.

## Structure

```
src/
├── config/websocket.config.js   # port and update interval
├── data/stocks.js               # seed stock list
├── services/stock.service.js    # price update logic
├── websocket/websocket.server.js # WebSocket server + broadcast loop
├── utils/random.js              # random price fluctuation helpers
└── server.js                    # entry point
```

## Run

```
npm install
npm start
```

Server listens on `ws://localhost:8080` (configurable via `PORT` env var).
