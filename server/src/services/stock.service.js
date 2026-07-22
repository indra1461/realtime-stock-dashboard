const stocks = require('../data/stocks');
function getAllStocks() {
return stocks;
}

function getMarketSnapshot(){
return stocks.map((stock) => ({
  ...stock,
}));
}

function updateStockPrice(symbol, newPrice){
  const stock = stocks.find((stock)=>
     stock.symbol === symbol
)
  if(!stock) return null

  const oldPrice = stock.price;
  if (oldPrice === newPrice) {
    return stock;
}
    stock.price = newPrice;
    const change = newPrice - oldPrice;
    const changePercent = (change/oldPrice)*100;
    stock.change = change;
    stock.changePercent = Number(changePercent.toFixed(2));;
    return stock;
}

module.exports = {getAllStocks,getMarketSnapshot, updateStockPrice};
