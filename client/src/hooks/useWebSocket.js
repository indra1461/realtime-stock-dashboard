import { useState, useEffect } from "react";
import websocketService from "../services/websocket.service";

function useWebSocket() {

   const [stocks, setStocks] = useState([]);

   useEffect(() => {

    websocketService.connect();
    const unsubscribe = websocketService.subscribe((message)=>{
        if (message.type === "MARKET_SNAPSHOT") {
    setStocks(message.data);
    return
}
if (message.type === "STOCK_UPDATE") {
    setStocks((previousStocks) => {
        return previousStocks.map(stock => {
            if(stock.symbol === message.data.symbol) {
                return message.data
            }
            return stock;
        })
    })
}
    })
  return () => {
        unsubscribe();
    };
    

}, []);
    return {
        stocks,
    }

}

export default useWebSocket;