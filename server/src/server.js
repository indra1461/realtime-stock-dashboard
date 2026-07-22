const express = require("express");
const http = require("http");

const config = require("./config/websocket.config");
const { initializeStockWebSocket } = require("./websocket/stock.websocket");

const app = express();
// Express App -> HTTP Server
const server = http.createServer(app); 

// Attach WebSocket
initializeStockWebSocket(server);

// Health Check API
app.get("/", (req, res) =>{
    res.json({
        success:true,
        message:"Realtime Stock Dashboard API Running"
    })
})
// Start Server

server.listen(config.PORT, () => {
    console.log("server running on ", config.PORT);
})