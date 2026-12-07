
import ListItems from '../ListItems';
import { useCartItems } from '../../store/selectors';

const Cart = () => {

  const cartItems = useCartItems();

  return (
    <div className="container">
      <h1>Корзина</h1>

      <div>
        <ListItems vegetables={cartItems || []} place="cart" />
      </div>
    </div>
  );
};

export default Cart;