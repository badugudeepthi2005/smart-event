function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="profile">
      <h1>👤 Profile</h1>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Roll No:</b> {user.rollNumber}</p>
      <p><b>Department:</b> {user.department}</p>
      <p><b>Role:</b> {user.role}</p>

      <button onClick={()=>{
        localStorage.clear();
        window.location.href="/login";
      }}>
        Logout
      </button>
    </div>
  );
}

export default Profile;