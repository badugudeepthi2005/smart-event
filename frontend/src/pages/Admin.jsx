import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {

  const [events, setEvents] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    category: "college",
    department: "All",
    maxParticipants: "",
    image: ""
  });

  // =============================
  // Fetch Events
  // =============================
  const fetchEvents = async () => {
    try {
      const res = await API.get("/api/events");
      setEvents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // =============================
  // Handle Input
  // =============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =============================
  // Create Event
  // =============================
  const createEvent = async () => {
    try {

      let data = { ...form };

      // ✅ Fix: college events should not have department
      if (data.category === "college") {
        data.department = "All";
      }

      await API.post("/api/events", data, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      alert("Event Created 🎉");
      fetchEvents();

    } catch (err) {
      alert("Error creating event");
    }
  };

  // =============================
  // Delete Event
  // =============================
  const deleteEvent = async (id) => {
    try {

      await API.delete(`/api/events/${id}`, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      alert("Deleted Successfully");
      fetchEvents();

    } catch {
      alert("Error deleting");
    }
  };

  // =============================
  // Update Event (Full)
  // =============================
  const updateEvent = async (e) => {

    const title = prompt("New Title", e.title);
    const description = prompt("New Description", e.description);
    const date = prompt("New Date (YYYY-MM-DD)", e.date?.split("T")[0]);
    const maxParticipants = prompt("Max Participants", e.maxParticipants);

    try {

      await API.put(`/api/events/${e._id}`, {
        title,
        description,
        date,
        maxParticipants
      }, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      alert("Updated Successfully");
      fetchEvents();

    } catch {
      alert("Error updating");
    }
  };

  // =============================
  // View Students
  // =============================
  const viewStudents = async (id) => {
    try {

      const res = await API.get(`/api/events/${id}/students`, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      if (res.data.length === 0) {
        alert("No students registered");
        return;
      }

      const list = res.data.map((s, i) =>
        `${i + 1}. ${s.name}
📧 ${s.email}
🏫 ${s.department} | Year: ${s.year}`
      ).join("\n------------------\n");

      alert(list);

    } catch {
      alert("Error fetching students");
    }
  };

  return (
    <div className="admin-container">

      <h1>⚙️ Admin Dashboard</h1>

      {/* =============================
          CREATE EVENT
      ============================== */}
      <div className="admin-form">

        <h2>Create Event</h2>

        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input type="date" name="date" onChange={handleChange} />

        <select name="category" onChange={handleChange}>
          <option value="college">College-wide</option>
          <option value="department">Department</option>
        </select>

        {form.category === "department" && (
          <select name="department" onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="AIML">AIML</option>
            <option value="AIDS">AIDS</option>
            <option value="EEE">EEE</option>
            <option value="ECE">ECE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        )}

        <input
          name="maxParticipants"
          placeholder="Max Participants"
          onChange={handleChange}
        />

        <input
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <button onClick={createEvent}>Create Event</button>

      </div>

      {/* =============================
          ALL EVENTS
      ============================== */}
      <h2>All Events</h2>

      {events.map(e => (
        <div key={e._id} className="admin-card">

          <h3>{e.title}</h3>
          <p>{e.description}</p>

          <p><b>Category:</b> {e.category}</p>

          {e.category === "department" && (
            <p><b>Dept:</b> {e.department}</p>
          )}

          <p><b>Date:</b> {new Date(e.date).toDateString()}</p>

          <p>
            👥 {e.registeredStudents?.length || 0} / {e.maxParticipants}
          </p>

          <div className="admin-actions">

            <button onClick={() => viewStudents(e._id)}>
              👥 View Students
            </button>

            <button onClick={() => updateEvent(e)}>
              ✏️ Update
            </button>

            <button onClick={() => deleteEvent(e._id)}>
              🗑 Delete
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}

export default Admin;