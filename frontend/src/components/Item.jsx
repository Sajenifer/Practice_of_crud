import { useState, useEffect } from "react";
import sendFrontendLog from "../utils/frontendLogger";

function Item() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const addItem = async () => {
    try {
     await sendFrontendLog({ message: "Add item clicked", level: "info", package: "frontend" });

      const res = await fetch("http://localhost:3000/com/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ item })
      });

      const data = await res.text();
      await sendFrontendLog({ message: "Item added successfully", level: "info", package: "frontend" });
      alert(data);
      setItem("");
      getItems();   
    } catch (err) {
      await sendFrontendLog({ message: err.message, level: "error", package: "frontend" });
      console.log(err);
    }
  };

  // Get items
  const getItems = async () => {
    try {
      await sendFrontendLog({ message: "Fetching items", level: "info", package: "frontend" });
      const res = await fetch("http://localhost:3000/com/get");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      await  sendFrontendLog({ message: err.message, level: "error", package: "frontend" });
      console.log(err);
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <div>
      <h2>Item Manager</h2>

      <input
        type="text"
        value={item}
        placeholder="Enter item"
        onChange={(e) => setItem(e.target.value)}
      />

      <button onClick={addItem}>Add Item</button>

      <h3>Items</h3>
      <ul>
        {items.map((val, index) => (
          <li key={index}>{val.item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Item;