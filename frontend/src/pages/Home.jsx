function Home() {
  return (
    <div className="home">

      <h1>🎓 Smart Campus Event Management</h1>
      <p>Discover • Register • Participate</p>

      <div className="home-buttons">
        <button onClick={()=>window.location.href="/login"}>
          Login
        </button>

        <button onClick={()=>window.location.href="/register"}>
          Register
        </button>
      </div>

    </div>
  );
}

export default Home;