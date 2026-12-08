import { useState } from "react";
import { Order } from "../types/types";
import { cartStore } from "../store/slices/cart";
import { warehouseStore } from "../store/slices/warehouse";
import { ordersStore } from "../store/slices/orders";

const useCheckout = () => {
  const [status, setStatus] = useState<string>("pending");
  
  const changeWarehouse = () => {
    const items = cartStore().cart?.items;
    console.log("items", items);
    if (items?.length > 0) {
      items.forEach((item) => {
        warehouseStore().decreaseWarehouse(item);
      });
    } else {
      setStatus("error");
    }
  };
  const clearCart = () => {
    cartStore().clearCart();
  };
  
  const proceedToCheckout = (nextOrder: Order) => {
    if (nextOrder) {
      changeWarehouse();
      setStatus("success");
      ordersStore().addOrder(nextOrder);
      clearCart();
    } else {
      setStatus("error");
    }
  };
  const checkout = () => {
    const nextOrder = {
      id: new Date().getTime().toString(),
      date: new Date().toISOString(),
      items: cartStore().cart.items || [],
      total: cartStore().getTotalPrice(),
    };
    if (nextOrder.items.length === 0) {
      setStatus("error");
      return;
    }
    proceedToCheckout(nextOrder);
  };
  
  return { checkout, status };
};

export default useCheckout;
