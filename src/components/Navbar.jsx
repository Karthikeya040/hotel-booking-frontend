
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const wishlist = useSelector((state) => state.wishlist.rooms);
  const location = useLocation();

  const isLoggedIn = Boolean(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      <div className="nav-container">

        <Link to="/" className="logo">
          StayEase
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>

          <Link to="/rooms">Explore Rooms</Link>

          <Link to="/wishlist">
            Wishlist
            <span className="wishlist-count">
              {wishlist.length}
            </span>
          </Link>

          <Link to="/add-room">Add Room</Link>
        </div>

        <div className="nav-buttons">
          {isLoggedIn ? (
            <Link to="/logout" className="login-btn">
              Logout
            </Link>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
