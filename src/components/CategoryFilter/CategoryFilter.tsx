import React from "react";
import styles from "./CategoryFilter.module.scss";

interface Props {
  currentCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<Props> = ({ currentCategory, onCategoryChange }) => {
  const categories = [
    { label: "Все", value: "all" },
    { label: "Еда", value: "Еда" },
    { label: "Одежда", value: "Одежда" },
    { label: "Электроника", value: "Электроника" },
  ];

  return (
    <div className={styles.categoryFilter}>
      {categories.map((c) => (
        <button
          key={c.value}
          className={currentCategory === c.value ? styles.active : ""}
          onClick={() => onCategoryChange(c.value)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;