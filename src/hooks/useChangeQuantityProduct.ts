import { decreaseWarehouse, increaseWarehouse, addToCart, removeFromCart } from '../store/selectors';


export const useChangeQuantityProduct = () => {
 
  const increment = (vegetableId: string) => {
    decreaseWarehouse(vegetableId);
    addToCart(vegetableId);
  };
  

  const decrement = (vegetableId: string) => {
    increaseWarehouse(vegetableId);
    removeFromCart(vegetableId);
  };

  return { increment, decrement };
};