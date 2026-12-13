
function Navbar() {
  return (
    <header className="navbar">

      <div>
        <h2>Dashboard</h2>
        <p>DriveSure Administration</p>
      </div>

      <div className="navbar-right">
        <span className="admin-name">● admin</span>
        <button className="logout-btn">
          Logout
        </button>
      </div>

    </header>
  );
}

export default Navbar;
