import ListOrders from "../ListOrders";
import { useOrders } from "../../store/selectors";

const Orders = () => {

  const orders = useOrders();

  return (
    <div className="container">
      <h1>Заказы</h1>

      <div>
        <ListOrders orders={orders || []} />
      </div>
    </div>
  );
};

export default Orders;