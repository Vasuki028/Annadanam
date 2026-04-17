import { useState } from "react";
import { postDonation } from "../api/foodApi";

export default function DonationForm() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    foodItem: "",
    quantity: "",
    expiryDate: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const res = await postDonation(formData);
      setMessage(res.data.message || "Food donation posted successfully!");
      setFormData({ foodItem: "", quantity: "", expiryDate: "", location: "" });
    } catch (err) {
      console.error(err);
      setError("Error posting donation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-section">
      <div className="form-card stagger-list">
        <h2>Post A Food Donation</h2>
        <p>Share clear details so volunteers can coordinate pickup quickly.</p>

        <form className="app-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="food-item">Food Item</label>
            <input
              id="food-item"
              type="text"
              name="foodItem"
              placeholder="Cooked rice, bread packs, fruits..."
              value={formData.foodItem}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              id="quantity"
              type="text"
              name="quantity"
              placeholder="Example: Serves 20"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="expiry-date">Best Before</label>
            <input
              id="expiry-date"
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="location">Pickup Location</label>
            <input
              id="location"
              type="text"
              name="location"
              placeholder="Area, landmark, city"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-footer">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Donation"}
            </button>
          </div>
        </form>

        {message && <div className="feedback success">{message}</div>}
        {error && <div className="feedback error">{error}</div>}
      </div>
    </section>
  );
}
