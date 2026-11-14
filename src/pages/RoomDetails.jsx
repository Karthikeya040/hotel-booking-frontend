
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { addToWishlist } from "../features/wishlistSlice";

function RoomDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [room, setRoom] = useState(null);

  useEffect(() => {
    getRoom();
  }, [id]);

  async function getRoom() {
    try {
      const response = await api.get(`/rooms/${id}`);
      setRoom(response.data);
    } catch (error) {
      console.log("Error fetching room", error);
    }
  }

  function handleWishlist() {
    dispatch(addToWishlist(room));
    alert("Room added to Wishlist!");
  }

  if (!room) {
    return <div className="container">Loading room details...</div>;
  }

  return (
    <div className="details-container">

      <img
        src={room.image}
        alt={room.name}
      />

      <div style={{ padding: "10px" }}>

        <h2>{room.name}</h2>

        <p>📍 {room.location}</p>

        <p>Room Type: {room.type}</p>

        <p>⭐ Rating: {room.rating} / 5</p>

        <div className="room-price">
          ₹{room.price} <small>/ night</small>
        </div>

        <h3 style={{ marginTop: "25px" }}>
          About This Hotel
        </h3>

        <p style={{
          marginTop: "12px",
          lineHeight: "1.8",
          color: "#666"
        }}>
          {room.description}
        </p>

        <p style={{ marginTop: "20px" }}>
          <strong>Availability: </strong>
          {room.available ? "Available" : "Not Available"}
        </p>

        <div style={{
          display: "flex",
          gap: "15px",
          marginTop: "25px",
          flexWrap: "wrap"
        }}>

          <button
            className="secondary-btn"
            onClick={handleWishlist}
          >
            ♡ Add to Wishlist
          </button>

          <Link
            to="/rooms"
            className="primary-btn"
          >
            Back to Hotels
          </Link>

        </div>

      </div>

    </div>
  );
}

export default RoomDetails;
