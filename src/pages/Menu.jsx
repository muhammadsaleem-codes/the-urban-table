
import { useState, useEffect } from "react";
import FoodCard from "../components/FoodCard";
import menuData from "../data/menuData";

function Menu() {
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const savedMenu = localStorage.getItem("urban-table-menu");

      return savedMenu ? JSON.parse(savedMenu) : menuData;
    } catch (error) {
      console.error("Could not load menu:", error);
      return menuData;
    }
  });

  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "urban-table-menu",
      JSON.stringify(menuItems)
    );
  }, [menuItems]);

  const categories = ["All", "Starters", "Main Course", "Desserts"];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section inner-page">
      <div className="page-heading">
        <span className="eyebrow">MADE WITH PASSION</span>
        <h1>Our <span>Menu</span></h1>
        <p>Explore our carefully curated selection of signature dishes.</p>
      </div>

      <div className="menu-search">
        <input
          type="text"
          placeholder="Search your favourite dish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {searchTerm && (
          <button onClick={() => setSearchTerm("")}>
            Clear
          </button>
        )}
      </div>

      <div className="filter-buttons">
        {categories.map((item) => {
          const count =
            item === "All"
              ? menuItems.length
              : menuItems.filter(
                  (food) => food.category === item
                ).length;

          return (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item} ({count})
            </button>
          );
        })}
      </div>

      {filteredItems.length > 0 ? (
        <div className="food-grid">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No dishes found</h3>
          <p>
            We couldn't find any dishes matching "{searchTerm}".
            Try another search.
          </p>
        </div>
      )}
    </section>
  );
}

export default Menu;
