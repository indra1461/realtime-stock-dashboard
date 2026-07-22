import useWebSocket from "../hooks/useWebSocket";
import StockTable from "../components/stock/StockTable";

const Dashboard = () => {
  const { stocks } = useWebSocket();
  return (
    <div>
      <h1>Realtime Stock Dashboard</h1>

            <StockTable stocks={stocks} />
      
    </div>
  )
}

export default Dashboard
