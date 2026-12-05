import { VegetableItem } from "../../types/types";
import styles from "./styles.module.css";

interface ItemProps {
  vegetable: VegetableItem;
}

const Item = ({ vegetable }: ItemProps) => {
  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <h4>{vegetable.name}</h4>
      </div>
      <div className={styles.itemInfo}>
        {vegetable.quantity && <p>Количество: {vegetable.quantity}</p>}
        {vegetable.price && <p>Стоимость: {vegetable.price}₽</p>}
      </div>
    </div>
  );
};

export default Item;
