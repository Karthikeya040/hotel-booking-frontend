
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../features/wishlistSlice";

function RoomCard({ room, onDelete }) {

  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlist.rooms);

  const isWishlisted = wishlist.some(
    (item) => item.id === room.id
  );

  function handleWishlist() {
    if (isWishlisted) {
      dispatch(removeFromWishlist(room.id));
    } else {
      dispatch(addToWishlist(room));
    }
  }

  return (
    <div className="room-card">

      <img
        src={room.image}
        alt={room.name}
      />

      <div className="room-info">

        <h3>{room.name}</h3>

        <p>📍 {room.location}</p>

        <p>Room Type: {room.type}</p>

        <p>⭐ {room.rating} / 5</p>

        <div className="room-price">
          ₹{room.price} <small>/ night</small>
        </div>

        <div style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          flexWrap: "wrap"
        }}>

          <Link
            to={`/rooms/${room.id}`}
            className="primary-btn"
          >
            View Details
          </Link>

          <button
            className="primary-btn"
            onClick={handleWishlist}
          >
            {isWishlisted ? "♥ Saved" : "♡ Add to Wishlist"}
          </button>

          {onDelete && (
            <button
              className="delete-btn"
              onClick={() => onDelete(room.id)}
            >
              Remove
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default RoomCard;
    