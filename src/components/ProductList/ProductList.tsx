import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { fetchProducts } from "../../store/productsSlice";
import ProductCard from "../ProductCard/ProductCard";
import { Spin, Pagination } from "antd";
import SortControl from "../SortControl/SortControl";
import CategoryFilter from "../CategoryFilter/CategoryFilter";
import { useFilters } from "../../hooks/hooks";
import styles from "./ProductList.module.scss";

const ITEMS_PER_PAGE = 4;

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((state) => state.products);
  const { category, sortOrder, page, setFilters } = useFilters();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSortChange = (newOrder: "asc" | "desc") => {
    setFilters({ sortOrder: newOrder, page: 1 });
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ page: newPage });
  };

  const handleCategoryChange = (newCategory: string) => {
    setFilters({ category: newCategory, page: 1 });
  };

  if (loading) {
    return <Spin size="large" style={{ display: "block", margin: "50px auto" }} />;
  }
  const filteredItems = category === "all" 
    ? items 
    : items.filter((p) => p.category === category);

  const sortedItems = [...filteredItems].sort((a, b) =>
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  );

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedItems = sortedItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div>
      <div className={styles.kz}>
        <CategoryFilter 
        currentCategory={category} 
        onCategoryChange={handleCategoryChange} 
      />
      
      <SortControl 
        sortOrder={sortOrder} 
        onChange={handleSortChange} 
      />
      </div>
      

      <div className={styles.productsGrid}>
        {paginatedItems.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {sortedItems.length > ITEMS_PER_PAGE && (
        <div className={styles.pagination}>
          <Pagination
            current={page}
            pageSize={ITEMS_PER_PAGE}
            total={sortedItems.length}
            onChange={handlePageChange}
            showSizeChanger={false}
          />
        </div>
      )}
    </div>
  );
};

export default ProductList;