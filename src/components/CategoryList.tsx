import { useState } from "react";
import styles from "../styles/CategoryList.module.css";

type Props = {
  categories: string[];
  onSelectCategory: (category: string | null) => void;
};

export default function CategoryList({ categories, onSelectCategory }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelected(value === "all" ? null : value);
    onSelectCategory(value === "all" ? null : value);
  };

  return (
    <div className={styles.box}>
      <h4>Categories</h4>
      <select value={selected ?? "all"} onChange={handleChange} className={styles.dropdown}>
        <option value="all">All</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
