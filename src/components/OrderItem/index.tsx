import { Order, VegetableItem } from "../../types/types";
import styles from "./styles.module.css";

interface OrderItemProps {
  order: Order;
  index: number;
}

const OrderItem = ({ order, index }: OrderItemProps) => {
  return (
    <div className={styles.item}>
        <h4>Заказ №{index + 1}</h4>
        <p>Дата заказа: {new Date(order.date).toLocaleDateString()}</p>
        <div className={styles.itemList}>
          {order.items.map((item: VegetableItem) => (
            <div key={item.id} className={styles.itemListRow}>
              <h5>{item.name}</h5>
              <p>Количество: {item.quantity}</p>
              <p>Цена: {item.price}₽</p>
              <p>Всего: {item.quantity ? item.quantity * (item.price ?? 0) : 0}₽</p>
            </div>
          ))}
        </div>
        <p>Общая стоимость: {order.total}₽</p>
    </div>
  );
};

export default OrderItem;
