
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { addToWishlist } from "../features/wishlistSlice";

function RoomDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [room, setRoom] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingId, setBookingId] = useState("");

  const today = new Date();
  const minDate =
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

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

  // Check login before opening booking
  function handleBookRoom() {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login or register to book a room.");

      navigate("/login", {
        state: { from: location.pathname }
      });

      return;
    }

    setShowBooking(!showBooking);
    setBookingMessage("");
  }

  const nights =
    checkIn && checkOut
      ? Math.round(
          (Date.parse(checkOut + "T00:00:00Z") -
            Date.parse(checkIn + "T00:00:00Z")) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const totalPrice = nights > 0 ? nights * Number(room?.price) : 0;

  async function handleBooking() {
    // Check login again before confirming booking
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login to confirm your booking.");

      navigate("/login", {
        state: { from: location.pathname }
      });

      return;
    }

    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }

    if (checkIn < minDate || nights <= 0) {
      alert("Please select valid booking dates.");
      return;
    }

    if (!room.available) {
      alert("This room is currently unavailable.");
      return;
    }

    try {
      setBookingLoading(true);
      setBookingMessage("");

      const response = await api.post("/bookings", {
        roomId: room.id,
        roomName: room.name,
        location: room.location,
        checkIn,
        checkOut,
        nights,
        pricePerNight: Number(room.price),
        totalPrice,
        status: "Confirmed"
      });

      setBookingId(response.data.id);
      setBookingMessage("Your room has been booked successfully!");

    } catch (error) {
      console.error("Booking error:", error);
      setBookingMessage(
        "Unable to complete booking. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  if (!room) {
    return <div className="container">Loading room details...</div>;
  }

  return (
    <div className="details-container">

      <img src={room.image} alt={room.name} />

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

          <button
            className="primary-btn"
            onClick={handleBookRoom}
            disabled={!room.available}
          >
            Book Room
          </button>

          <Link to="/rooms" className="primary-btn">
            Back to Hotels
          </Link>

        </div>

        {showBooking && (
          <div style={{
            marginTop: "30px",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "10px"
          }}>

            <h2>Book Your Room</h2>

            <p>Select your stay dates below.</p>

            <div style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              marginTop: "20px"
            }}>

              <div style={{ flex: "1", minWidth: "200px" }}>
                <label><strong>Check-in Date</strong></label>

                <input
                  type="date"
                  value={checkIn}
                  min={minDate}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setCheckOut("");
                    setBookingMessage("");
                  }}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "12px",
                    marginTop: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "6px"
                  }}
                />
              </div>

              <div style={{ flex: "1", minWidth: "200px" }}>
                <label><strong>Check-out Date</strong></label>

                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || minDate}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setBookingMessage("");
                  }}
                  disabled={!checkIn}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "12px",
                    marginTop: "8px",
                    border: "1px solid #ccc",
                    borderRadius: "6px"
                  }}
                />
              </div>

            </div>

            {nights > 0 && (
              <div style={{
                marginTop: "25px",
                padding: "15px",
                background: "#f5f5f5",
                borderRadius: "8px"
              }}>

                <h3>Booking Summary</h3>

                <p>Hotel: {room.name}</p>
                <p>Price per night: ₹{room.price}</p>
                <p>Number of nights: {nights}</p>

                <h3>Total Amount: ₹{totalPrice}</h3>

              </div>
            )}

            <button
              className="primary-btn"
              onClick={handleBooking}
              disabled={
                bookingLoading ||
                nights <= 0 ||
                bookingMessage.includes("successfully")
              }
              style={{ marginTop: "20px" }}
            >
              {bookingLoading ? "Booking..." : "Confirm Booking"}
            </button>

            {bookingMessage && (
              <div style={{ marginTop: "20px" }}>
                <h3>{bookingMessage}</h3>

                {bookingId && (
                  <p>
                    Booking ID: <strong>{bookingId}</strong>
                  </p>
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default RoomDetails;
