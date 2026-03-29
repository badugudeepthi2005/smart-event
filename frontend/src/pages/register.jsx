import { useState } from "react";
import API from "../services/api";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    department: "CSE",
    year: "1",
    phone: ""
  });

  const handleRegister = async () => {
    try {
      await API.post("/api/auth/register", form);
      alert("Registered Successfully");
      window.location.href = "/login";
    } catch {
      alert("Registration Failed");
    }
  };

  return (
    <div className="auth-container">

      <h2 className="title">REGISTER</h2>

      <div className="glass auth-box">

        <input placeholder="Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}/>

        <input placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}/>

        <input placeholder="Roll Number"
          onChange={(e)=>setForm({...form,rollNumber:e.target.value})}/>

        {/* NEW: Phone Number */}
        <input placeholder="Phone Number"
          onChange={(e)=>setForm({...form,phone:e.target.value})}/>

        <select onChange={(e)=>setForm({...form,department:e.target.value})}>
          <option>CSE</option>
          <option>IT</option>
          <option>AIML</option>
          <option>AIDS</option>
          <option>EEE</option>
          <option>ECE</option>
          <option>MECH</option>
          <option>CIVIL</option>
        </select>

        {/* NEW: Year of Study */}
        <select onChange={(e)=>setForm({...form,year:e.target.value})}>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        <input type="password" placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})}/>

        <button onClick={handleRegister}>REGISTER</button>

        <p>
          Already have account?
          <span
          style={{ color: "#1eb8b2", cursor: "pointer" }} 
          onClick={()=>window.location.href="/login"}> Login</span>
        </p>

      </div>
    </div>
  );
}

export default Register;