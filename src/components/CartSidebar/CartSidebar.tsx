import React from "react";
import { Drawer, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useAppSelector, useAppDispatch } from "../../hooks/hooks";
import { closeCart } from "../../store/cartSlice";
import CartItem from "../CartItem/CartItem";
import styles from "./CartSidebar.module.scss";

const CartSidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isOpen, items } = useAppSelector((state) => state.cart);

  const handleClose = () => {
    dispatch(closeCart());
  };

  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <Drawer
      title="Корзина"
      placement="right"
      onClose={handleClose}
      open={isOpen}
      width={400}
      className={styles.cartSidebar}
      closable={false}
      extra={
        <Button type="text" icon={<CloseOutlined />} onClick={handleClose} />
      }
    >
      <div className={styles.cartContent}>
        {items.length === 0 ? (
          <p className={styles.emptyCart}>Корзина пуста</p>
        ) : (
          <>
            <div className={styles.itemsList}>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className={styles.cartTotal}>
              <h3>Итого: {totalPrice} ₽</h3>
              <Button type="primary" size="large" block>
                Оформить заказ
              </Button>
            </div>
          </>
        )}
      </div>
    </Drawer>
  );
};

export default CartSidebar;