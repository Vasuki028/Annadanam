import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import DonationForm from "./Components/DonationForm";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element= {<Home/>}  />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/donate" element={<DonationForm />} />
      </Routes>
    </Router>
  );
}

export default App;
