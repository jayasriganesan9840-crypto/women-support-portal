
import React from "react";

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {

    const categories = [
        "All",
        "Women's Rights",
        "Government Schemes",
        "Helplines",
        "Support Organizations"
    ];

    return (
        <div className="category-filter">
            <label htmlFor="category">Filter by Category:</label>

            <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
            >
                {categories.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CategoryFilter;
