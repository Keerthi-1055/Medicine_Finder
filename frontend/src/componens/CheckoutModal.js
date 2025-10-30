import React, { useState } from "react";
import { createOrder } from "../api";

function CheckoutModal({ medicine, onClose }) {
  const [quantity, setQuantity] = useState(1);

  const handleOrder = async () => {
    const result = await createOrder({
      medicineId: medicine._id,
      quantity,
    });
    alert(result.message || "Order placed successfully!");
    onClose();
  };

  return (
    <div className="form-container">
      <h3>Confirm Order</h3>
      <p>{medicine.name}</p>
      <p>Price: ₹{medicine.price}</p>
      <input type="number" value={quantity} min="1"
        onChange={(e) => setQuantity(e.target.value)} />
      <button onClick={handleOrder}>Confirm</button>
      <button onClick={onClose} style={{ background: "red", marginTop: "5px" }}>
        Cancel
      </button>
    </div>
  );
}

export default CheckoutModal;
