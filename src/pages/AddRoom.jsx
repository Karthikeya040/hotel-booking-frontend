
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddRoom() {
  const navigate = useNavigate();

  const [room, setRoom] = useState({
    name: "",
    location: "",
    type: "Standard",
    price: "",
    image: "",
    rating: "4",
    description: "",
    available: true
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setRoom({
      ...room,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/rooms", {
        ...room,
        price: Number(room.price),
        rating: Number(room.rating)
      });

      alert("Hotel added successfully!");
      navigate("/rooms");

    } catch (error) {
      console.log("Error adding hotel", error);
      alert("Unable to add hotel.");
    }
  }

  return (
    <div className="form-container">

      <h2>Add New Hotel</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Hotel Name</label>
          <input
            type="text"
            name="name"
            value={room.name}
            onChange={handleChange}
            placeholder="Enter hotel name"
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={room.location}
            onChange={handleChange}
            placeholder="Enter hotel location"
            required
          />
        </div>

        <div className="form-group">
          <label>Room Type</label>
          <select
            name="type"
            value={room.type}
            onChange={handleChange}
          >
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Suite">Suite</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price Per Night (₹)</label>
          <input
            type="number"
            name="price"
            value={room.price}
            onChange={handleChange}
            placeholder="Enter price"
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Hotel Image URL</label>
          <input
            type="url"
            name="image"
            value={room.image}
            onChange={handleChange}
            placeholder="Paste image URL"
            required
          />
        </div>

        <div className="form-group">
          <label>Rating</label>
          <select
            name="rating"
            value={room.rating}
            onChange={handleChange}
          >
            <option value="3">3 Stars</option>
            <option value="3.5">3.5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="4.5">4.5 Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={room.description}
            onChange={handleChange}
            placeholder="Describe the hotel"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Availability</label>
          <select
            name="available"
            value={String(room.available)}
            onChange={(e) =>
              setRoom({
                ...room,
                available: e.target.value === "true"
              })
            }
          >
            <option value="true">Available</option>
            <option value="false">Not Available</option>
          </select>
        </div>

        <button type="submit" className="primary-btn">
          Add Hotel
        </button>

      </form>

    </div>
  );
}

export default AddRoom;
