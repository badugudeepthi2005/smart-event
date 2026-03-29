import { useEffect, useState } from "react";
import API from "../services/api";

const departments = ["CSE","IT","AIML","AIDS","EEE","ECE","MECH","CIVIL"];

function Events() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ DEFAULT FIX
  const [cat, setCat] = useState("college");
  const [dept, setDept] = useState("All");

  const [showDept, setShowDept] = useState(false);

  // 🔄 Fetch events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/api/events");

        console.log("EVENTS:", res.data); // ✅ DEBUG

        setEvents(res.data);
        setLoading(false);

      } catch (err) {
        console.log(err);
      }
    };

    fetchEvents();
  }, []);

  // 🎯 FILTER LOGIC (FINAL FIX)
  const filteredEvents = events.filter(e => {

    // College-wide
    if (cat === "college") {
      return e.category === "college";
    }

    // Department
    if (cat === "department") {

      if (dept === "All") {
        return e.category === "department";
      }

      return (
        e.category === "department" &&
        e.department === dept
      );
    }

    return true;
  });

  // 🎟 Register
  const handleRegister = async (id) => {
    try {
      await API.post(`/api/events/${id}/register`);
      alert("Registered Successfully 🎉");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="layout">

      {/* 🔥 SIDEBAR */}
      <div className="sidebar">

        <h2>Events</h2>

        {/* ✅ ONLY ONE CATEGORY */}
        <button onClick={()=>{
          setCat("college");
          setDept("All");
        }}>
          College-wide
        </button>

        {/* ✅ DEPARTMENT DROPDOWN */}
        <button onClick={()=>{
          setCat("department");
          setShowDept(!showDept);
        }}>
          Departments ⌄
        </button>

        {showDept && (
          <div className="dept-list">

            <button onClick={()=>setDept("All")}>All</button>

            {departments.map(d => (
              <button key={d} onClick={()=>setDept(d)}>
                {d}
              </button>
            ))}

          </div>
        )}

      </div>

      {/* 📅 MAIN */}
      <div className="main">

        <h1>🎓 Campus Events</h1>

        {loading ? (
          <p>Loading events...</p>
        ) : filteredEvents.length === 0 ? (
          <p>No events found 😔</p>
        ) : (

          filteredEvents.map(e => (
            <div key={e._id} className="event-card">

              {/* IMAGE */}
              <img
  src={
    e.image && e.image.startsWith("http")
      ? e.image
      : "https://images.unsplash.com/photo-1523580494863-6f3031224c94"
  }
  className="event-img"
  alt="event"
/>

              <div className="event-body">

                <h3>{e.title}</h3>
                <p>{e.description}</p>

                <p><b>Date:</b> {new Date(e.date).toDateString()}</p>

                <p><b>Category:</b> {e.category}</p>

                {e.category === "department" && (
                  <p><b>Dept:</b> {e.department}</p>
                )}

                {(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  const canRegister =
    e.category === "college" ||
    (e.category === "department" &&
      e.department?.trim().toLowerCase() ===
      user?.department?.trim().toLowerCase());

  return (
    <button
  onClick={() => handleRegister(e._id)}
>
  Register
</button>
  );
})()}

              </div>

            </div>
          ))

        )}

      </div>

    </div>
  );
}

export default Events;