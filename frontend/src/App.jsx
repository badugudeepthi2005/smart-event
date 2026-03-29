import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Events from "./pages/events";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import MyEvents from "./pages/MyEvents";



function Layout() {
  const location = useLocation(); // ✅ FIX
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      {/* ✅ Hide navbar on login & register */}
      {user && location.pathname !== "/login" && location.pathname !== "/register" && (
        <Navbar />
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<Events />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/my-events" element={<MyEvents />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;