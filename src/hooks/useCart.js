import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  toggleCart,
  closeCart,
  selectCartItems,
  selectCartTotal,
  selectCartCount,
  selectCartIsOpen,
} from "../store/slices/cartSlice";

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const isOpen = useSelector(selectCartIsOpen);

  return {
    items,
    total,
    count,
    isOpen,
    addItem: (product) => dispatch(addItem(product)),
    removeItem: (id) => dispatch(removeItem(id)),
    updateQuantity: (id, quantity) => dispatch(updateQuantity({ id, quantity })),
    clearCart: () => dispatch(clearCart()),
    toggleCart: () => dispatch(toggleCart()),
    closeCart: () => dispatch(closeCart()),
  };
};