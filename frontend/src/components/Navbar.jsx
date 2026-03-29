import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="navbar">
      <h2>Smart Campus</h2>

      <div>
        <Link to="/events">Events</Link>

        {user?.role === "admin" && (
          <Link to="/admin">Admin</Link>
        )}

        <span style={{ marginLeft: "15px" }}>
          👤 {user?.name}
        </span>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
          style={{
            marginLeft: "10px",
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 10px"
          }}
        >
          Logout
        </button>
        <button onClick={() => window.location.href="/my-events"}>
  My Events
</button>
      </div>
    </div>
  );
}

export default Navbar;