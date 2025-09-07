import React from "react";
import { InputNumber, Button } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import type { CartItem as TCartItem } from "../../store/cartSlice";
import { useAppDispatch } from "../../hooks/hooks";
import { updateQuantity, removeFromCart } from "../../store/cartSlice";
import styles from "./СartItem.module.scss";

interface Props {
  item: TCartItem;
}

const CartItem: React.FC<Props> = React.memo(({ item }) => {
  const dispatch = useAppDispatch();

const handleQuantityChange = (value: number | null) => {
  dispatch(updateQuantity({ id: item.id, quantity: value || 1 }));
};

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className={styles.cartItem}>
      <img src={item.image} alt={item.name} className={styles.itemImage} />
      <div className={styles.itemInfo}>
        <h4>{item.name}</h4>
        <p>{item.price} ₽</p>
        <div className={styles.quantityControls}>
          <InputNumber
            min={1}
            value={item.quantity}
            onChange={handleQuantityChange}
            size="small"
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={handleRemove}
          />
        </div>
      </div>
    </div>
  );
});

CartItem.displayName = 'CartItem';
export default CartItem;