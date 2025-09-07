import React from "react";
import { ShoppingCartOutlined } from "@ant-design/icons";
import { useAppSelector, useAppDispatch } from "../../hooks/hooks";
import { toggleCart } from "../../store/cartSlice";
import styles from "./CartIcon.module.scss";

const CartIcon: React.FC = () => {
  const dispatch = useAppDispatch();
  const { totalCount } = useAppSelector((state) => state.cart);

  const handleClick = () => {
    dispatch(toggleCart());
  };

  return (
    <div className={styles.cartIcon} onClick={handleClick}>
      <ShoppingCartOutlined className={styles.icon} />
      {totalCount > 0 && (
        <span className={styles.badge}>{totalCount}</span>
      )}
    </div>
  );
};

export default CartIcon;