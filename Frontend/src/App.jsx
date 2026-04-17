import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Register from "./Components/Register";
import Login from "./Components/Login";
import DonationForm from "./Components/DonationForm";
import DonationList from "./Components/DonationList";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";

function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <main className="page-wrap">
      <div className="route-stage" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/donations" element={<DonationList />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/donate"
            element={
              <ProtectedRoute>
                <DonationForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </main>
  );
}

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
