import ListItems from "../ListItems";
import { useCartItems } from "../../store/selectors";
import useCartStore from "../../store/slices/cart";
import useCheckout from "../../hooks/useChangeQuantityProduct";

const Cart = () => {
  const cartItems = useCartItems();
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const {checkout, status} = useCheckout();
  return (
    <div className="container">
      <h1>Корзина</h1>

      <div>
        {cartItems && cartItems.length === 0 && <p>Корзина пуста</p>}
        {cartItems?.length !== 0 && (
          <ListItems vegetables={cartItems || []} place="cart" />
        )}
      </div>
      {cartItems?.length !== 0 && (
        <div>
          <p>Общая стоимость: {totalPrice}₽</p>
          <button onClick={() => checkout()}>Оформить заказ</button>
          {status === 'success' && <p>Заказ оформлен</p>}
          {status === 'error' && <p>Ошибка при оформлении заказа</p>}
        </div>
      )}
    </div>
  );
};

export default Cart;
