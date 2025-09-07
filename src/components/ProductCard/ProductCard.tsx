import React from "react";
import { Card, Button } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import type { Product } from "../../types/product";
import { useAppDispatch } from "../../hooks/hooks";
import { addToCart } from "../../store/cartSlice";
import styles from "./ProductCard.module.scss";

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <Card
      hoverable
      className={styles.productCard}
      cover={<img alt={product.name} src={product.image} className={styles.image} />}
      bodyStyle={{ padding: "12px" }}
    >
      <Card.Meta
        title={product.name}
        description={<p className={styles.productCard__category}>{product.category}</p>}
      />
      <p className={styles.productCard__price}>{product.price} ₽</p>
      <Button 
        type="primary" 
        icon={<ShoppingCartOutlined />} 
        block
        onClick={handleAddToCart}
      >
        В корзину
      </Button>
    </Card>
  );
};

export default ProductCard;