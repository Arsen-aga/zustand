import { Order, VegetableItem } from '../../types/types';
import OrderItem from '../OrderItem';
import styles from './styles.module.css';

interface ListOrdersProps {
  orders: Order[];
}

const ListOrders = ({ orders }: ListOrdersProps) => {


  if(!orders || orders.length === 0) return <div>No orders</div>;

  return (
    <div className={styles.listItems}>
      {orders.map((order: Order, index: number) => <OrderItem key={order.id} order={order} index={index} />)}
    </div>
  );
};

export default ListOrders;
