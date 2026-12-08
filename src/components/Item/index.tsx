import { VegetableItem } from "../../types/types";
import styles from "./styles.module.css";
import { removeFromCart, addToCart, deleteFromCart } from "../../store/selectors";
import useCartStore from "../../store/slices/cart";

interface ItemProps {
  vegetable: VegetableItem;
  place?: 'warehouse' | 'cart';
}

const Item = ({ vegetable, place }: ItemProps) => {
  const count = useCartStore((state) => state.findItemInCart(vegetable.id as string))?.quantity ?? 0;
  const totalPrice = vegetable.price ? vegetable.price * count : 0;
  
  const decrementCount = () => {
    removeFromCart(vegetable);
  };

  const incrementCount = () => {
    addToCart(vegetable);
  };

  const isWarehouse = place === 'warehouse';



  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <h4>{vegetable.name}</h4>
      </div>
      <div className={styles.itemInfo}>
        {vegetable.quantity && <p>Количество {isWarehouse ? 'на складе:' : 'в корзине:'} {vegetable.quantity}</p>}
        {vegetable.price && <p>Стоимость: {vegetable.price}₽</p>}
        {!isWarehouse && <p>Общая стоимость: {totalPrice}₽</p>}
        <div className={styles.itemButtons}>
          {isWarehouse && count === 0 && <button onClick={ incrementCount}
          className={styles.addButton}>
            Добавить в корзину
          </button>}
          {count > 0 && <div className={styles.itemCount}>
            <button className={styles.itemCountButton} onClick={decrementCount}>-</button>
            <span>{count}</span>
            <button className={styles.itemCountButton} onClick={incrementCount}>+</button>
            </div>}
            {count !== 0 && !isWarehouse && <button onClick={() => deleteFromCart(vegetable)} className={styles.removeButton}>Удалить из корзины</button>}
        </div>
      </div>
    </div>
  );
};

export default Item;
