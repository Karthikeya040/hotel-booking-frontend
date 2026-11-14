
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/wishlistSlice";
import RoomCard from "../components/RoomCard";
import { Link } from "react-router-dom";

function Wishlist() {
  const wishlist = useSelector((state) => state.wishlist.rooms);
  const dispatch = useDispatch();

  function handleRemove(id) {
    dispatch(removeFromWishlist(id));
  }

  return (
    <div className="container">

      <h1 className="section-title">
  My Wishlist ♡ ({wishlist.length})
</h1>

      <p className="section-description">
        Your favourite hotels, all in one place.
      </p>

      {wishlist.length === 0 ? (

        <div style={{
          backgroundColor: "white",
          padding: "50px 20px",
          textAlign: "center",
          borderRadius: "10px"
        }}>

          <h2>Your Wishlist is Empty</h2>

          <p style={{
            color: "#777",
            margin: "15px 0 25px"
          }}>
            Explore our hotels and save your favourite stays.
          </p>

          <Link to="/rooms" className="primary-btn">
            Explore Hotels
          </Link>

        </div>

      ) : (

        <div className="wishlist-grid">

          {wishlist.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onDelete={handleRemove}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;
