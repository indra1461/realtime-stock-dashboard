const WebSocket = require("ws");
const {
  getMarketSnapshot,
  updateStockPrice,
  getAllStocks,
} = require("../services/stock.service");
const config = require("../config/websocket.config");

let simulationStarted = false;

function initializeStockWebSocket(server){
    
    const wss = new WebSocket.Server({server});

   if (!simulationStarted) {
    simulationStarted = true;
    startMarketSimulation();
}

    function broadcast(data){
        const message = JSON.stringify(data);
    wss.clients.forEach((client) => {
        if(client.readyState === WebSocket.OPEN) {
            try {
            client.send(message);
            } catch (err) {
            console.error(err);
            }
        }
    });
}

function startMarketSimulation() {

    const simulationInterval = setInterval(() => {

        const stocks = getAllStocks();

        const randomStock =
            stocks[Math.floor(Math.random() * stocks.length)];

        const fluctuation = (Math.random() - 0.5) * 10;

        const newPrice = Number(
            (randomStock.price + fluctuation).toFixed(2)
        );

        const updatedStock = updateStockPrice(
            randomStock.symbol,
            newPrice
        );

        if (!updatedStock) {
    return;
}

        broadcast({
            type: "STOCK_UPDATE",
            data: updatedStock,
        });

    }, config.UPDATE_INTERVAL);

}

    wss.on("connection", (ws) => {
      console.log(`Client Connected. Total Clients: ${wss.clients.size}`);

         ws.on("close", () => {

    console.log(`Client Disconnected. Total Clients: ${wss.clients.size}`); 

});

        const snapshot = getMarketSnapshot();

        ws.send(JSON.stringify({
            type: "MARKET_SNAPSHOT",
            data: snapshot,
        }));

   
    })

   

    return wss
}


module.exports = {initializeStockWebSocket}