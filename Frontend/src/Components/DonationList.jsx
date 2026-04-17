import { useEffect, useState } from "react";
import { claimDonation, getDonations } from "../api/foodApi";
import { mockDonations } from "../data/mockDonations";

export default function DonationList() {
	const [donations, setDonations] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [feedback, setFeedback] = useState("");
	const [claimingId, setClaimingId] = useState("");

	const fetchDonations = async () => {
		setError("");
		setLoading(true);

		try {
			const res = await getDonations();
			const apiDonations = Array.isArray(res.data) ? res.data : [];
			setDonations(apiDonations.length > 0 ? apiDonations : mockDonations);
		} catch (err) {
			console.error(err);
			setDonations(mockDonations);
			setError("Unable to load live donations right now. Showing sample donations.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchDonations();
	}, []);

	const onClaim = async (id) => {
		setFeedback("");
		setError("");
		setClaimingId(id);

		if (String(id).startsWith("mock-")) {
			setDonations((prev) => prev.filter((item) => item._id !== id));
			setFeedback("Sample donation marked as claimed.");
			setClaimingId("");
			return;
		}

		try {
			const res = await claimDonation(id);
			setFeedback(res.data.message || "Donation claimed successfully!");
			setDonations((prev) => prev.filter((item) => item._id !== id));
		} catch (err) {
			console.error(err);
			setError(err.response?.data?.message || "Could not claim this donation.");
		} finally {
			setClaimingId("");
		}
	};

	return (
		<section className="feed-section stagger-list">
			<div className="feed-header">
				<h2>Available Donations</h2>
				<p>Claim quickly so nearby families receive food while it is still fresh.</p>
			</div>

			{loading && <div className="feed-placeholder">Loading donations...</div>}
			{error && <div className="feedback error">{error}</div>}
			{feedback && <div className="feedback success">{feedback}</div>}

			{!loading && !error && donations.length === 0 && (
				<div className="feed-placeholder">No available donations right now. Please check back soon.</div>
			)}

			<div className="feed-grid">
				{donations.map((item) => (
					<article className="feed-card" key={item._id}>
						<div className="feed-card-head">
							<h3>{item.foodItem}</h3>
							{item.isMock && <span className="mock-badge">Sample</span>}
						</div>
						<div className="feed-meta">
							<span>Quantity: {item.quantity}</span>
							<span>Location: {item.location}</span>
							<span>Best before: {new Date(item.expiryDate).toLocaleDateString()}</span>
						</div>
						<button className="btn btn-primary" disabled={claimingId === item._id} onClick={() => onClaim(item._id)}>
							{claimingId === item._id ? "Claiming..." : "Claim"}
						</button>
					</article>
				))}
			</div>
		</section>
	);
}
