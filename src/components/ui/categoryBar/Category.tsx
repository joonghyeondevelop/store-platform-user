import { useEffect, useState } from "react";
import { categories } from "../../../data/data";
import { Category } from "../../../utils/type";
import "./Category.css";

type CategoryValue = Category["value"];

const CategoryList = () => {
    const [activeCategory, setActiveCategory] = useState<CategoryValue>("ALL");

    return (
        <div className="category">
            {categories.map((item) => (
                <div
                    key={item.id}
                    className={`${
                        activeCategory === item.value ? "active" : ""
                    }`}
                    onClick={() => setActiveCategory(item.value)}
                >
                    {item.label}
                </div>
            ))}
        </div>
    );
};

export default CategoryList;
