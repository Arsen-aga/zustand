import { useState } from "react";
import { VegetableItem } from "../../types/types";
import styles from "./styles.module.css";
import { removeFromCart, addToCart, findItemInCart } from "../../store/selectors";

interface ItemProps {
  vegetable: VegetableItem;
  place?: 'warehouse' | 'cart';
}

const Item = ({ vegetable, place }: ItemProps) => {

  const count = findItemInCart(vegetable.id as string)?.quantity ?? 0;

  const decrementCount = () => {
    removeFromCart(vegetable.id as string);
  };

  const incrementCount = () => {
    addToCart(vegetable.id as string);
  };

  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <h4>{vegetable.name}</h4>
      </div>
      <div className={styles.itemInfo}>
        {vegetable.quantity && <p>Количество {place === 'warehouse' ? 'на складе:' : 'в корзине:'} {vegetable.quantity}</p>}
        {vegetable.price && <p>Стоимость: {vegetable.price}₽</p>}
        <div className={styles.itemButtons}>
          {place === 'warehouse' && count === 0 && <button onClick={ incrementCount}
          className={styles.addButton}>
            Добавить в корзину
          </button>}
          {place === 'warehouse' && count > 0 && <div className={styles.itemCount}>
            <button className={styles.itemCountButton} onClick={decrementCount}>-</button>
            <span>{count}</span>
            <button className={styles.itemCountButton} onClick={incrementCount}>+</button>
            </div>}
        </div>
      </div>
    </div>
  );
};

export default Item;
