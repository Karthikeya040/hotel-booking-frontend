
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditRoom() {
  const { id } = useParams();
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

  useEffect(() => {
    getRoom();
  }, [id]);

  async function getRoom() {
    try {
      const response = await api.get(`/rooms/${id}`);
      setRoom(response.data);
    } catch (error) {
      console.log("Error fetching hotel", error);
    }
  }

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
      await api.put(`/rooms/${id}`, {
        ...room,
        price: Number(room.price),
        rating: Number(room.rating)
      });

      alert("Hotel updated successfully!");
      navigate("/rooms");

    } catch (error) {
      console.log("Error updating hotel", error);
      alert("Unable to update hotel.");
    }
  }

  return (
    <div className="form-container">

      <h2>Edit Hotel Details</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Hotel Name</label>
          <input
            type="text"
            name="name"
            value={room.name}
            onChange={handleChange}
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
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label>Availability</label>
          <select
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
          Update Hotel
        </button>

      </form>

    </div>
  );
}

export default EditRoom;
