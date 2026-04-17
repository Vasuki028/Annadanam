import { useState } from "react";
import { postDonation } from "../api/foodApi";

export default function DonationForm() {
  const [formData, setFormData] = useState({
    foodItem: "",
    quantity: "",
    expiryDate: "",
    location: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await postDonation(formData);
      alert(res.data.message);  // "Food donation posted successfully!"
      setFormData({ foodItem: "", quantity: "", expiryDate: "", location: "" }); // reset form
    } catch (err) {
      console.error(err);
      alert("Error posting donation");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="foodItem"
        placeholder="Food Item"
        value={formData.foodItem}
        onChange={handleChange}
      />
      <input
        type="text"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
      />
      <input
        type="date"
        name="expiryDate"
        value={formData.expiryDate}
        onChange={handleChange}
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
      />
      <button type="submit">Donate</button>
    </form>
  );
}
