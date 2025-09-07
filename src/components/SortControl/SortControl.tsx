import React from "react";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import styles from "./SortControl.module.scss";

interface Props {
  sortOrder: "asc" | "desc";
  onChange: (order: "asc" | "desc") => void;
}

const SortControl: React.FC<Props> = ({ sortOrder, onChange }) => {
  return (
    <div className={styles.sortControl}>
      <button
        className={`${styles.button} ${sortOrder === "asc" ? styles.asc : styles.inactive
          }`}
        onClick={() => onChange("asc")}
      >
        <ArrowUpOutlined /> По возрастанию
      </button>

      <button
        className={`${styles.button} ${sortOrder === "desc" ? styles.desc : styles.inactive
          }`}
        onClick={() => onChange("desc")}
      >
        <ArrowDownOutlined /> По убыванию
      </button>
    </div>
  );
};

export default SortControl;
