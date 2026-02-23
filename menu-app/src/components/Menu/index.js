import React from "react";
import MenuItem from "../MenuItem";

const Menu = ({ menuName, menuItems }) => {
  return (
    <div className="menu">
      <h1>{menuName} Menu</h1>
      <div className="menuItems">
        {menuItems.map((item) => (
          <MenuItem
            key={item.itemId}
            items={item}   // Pass full object as "items"
          />
        ))}
      </div>
    </div>
  );
};

export default Menu;