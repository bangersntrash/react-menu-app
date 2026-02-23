import React from "react";
import "./App.css";
import MenuApp from "./components/MenuApp";
function App() {
  const menuData = [
    {
      menuName: "Dinner",
      menuItems: [
        {
          itemId: 1,
          itemPrice: "10",
          itemName: "Lasagne",
          itemDescription:
            "Meat and cheese layered between house-made pasta with bell peppers and onions",
        },
        {
          itemId: 2,
          itemPrice: "12",
          itemName: "Chicken Parmesan",
          itemDescription:
            "Breaded chicken topped with marinara and mozzarella, served with spaghetti",
        },
      ],
    },
    {
      menuName: "Dessert",
      menuItems: [
        {
          itemId: 3,
          itemPrice: "6",
          itemName: "Tiramisu",
          itemDescription:
            "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream",
        },
      ],
    },
  ];

  return <MenuApp data={menuData} />;
}
export default App;