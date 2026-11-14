
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import RoomCard from "../components/RoomCard";

function Home() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getRooms();
  }, []);

  async function getRooms() {
    try {
      const response = await api.get("/rooms");
      setRooms(response.data);
    } catch (error) {
      console.log("Error fetching rooms", error);
    }
  }

  const featuredRooms = rooms
    .filter((room) =>
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.location.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 3);

  return (
    <div>

      <section className="hero">
        <h1>Find Your Perfect Stay</h1>

        <p>
          Discover beautiful hotels, comfortable rooms and
          unforgettable experiences.
        </p>

        <Link to="/rooms" className="secondary-btn">
          Explore Hotels
        </Link>
      </section>

      <div className="container">

        <div className="form-container">
          <h2>Find Your Hotel</h2>

          <input
            type="text"
            placeholder="Search by hotel name or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "13px",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />
        </div>

        <h2 className="section-title">
          Featured Hotels
        </h2>

        <p className="section-description">
          Explore some of our popular hotels and find
          the perfect room for your next trip.
        </p>

        <div className="room-grid">
          {featuredRooms.length > 0 ? (
            featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))
          ) : (
            <p>No hotels found.</p>
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: "35px" }}>
          <Link to="/rooms" className="primary-btn">
            View All Hotels
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Home;
