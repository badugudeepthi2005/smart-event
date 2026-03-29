import { useEffect, useState } from "react";
import API from "../services/api";

function MyEvents() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const res = await API.get("/api/events/my-events");
        setEvents(res.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    };

    fetchMyEvents();
  }, []);

  return (
    <div className="main">

      <h1>🎫 My Registered Events</h1>

      {loading ? (
        <p>Loading...</p>
      ) : events.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "40px" }}>
          😔 You haven't registered for any events yet
        </p>
      ) : (

        <div className="event-grid">
          {events.map(e => (

            <div key={e._id} className="event-card">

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

                <button style={{ backgroundColor: "#28a745" }}>
                  Registered ✅
                </button>

              </div>

            </div>

          ))}
        </div>

      )}

    </div>
  );
}

export default MyEvents;