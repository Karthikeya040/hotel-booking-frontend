
import { useEffect, useState } from "react";
import api from "../services/api";
import RoomCard from "../components/RoomCard";

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState("");
  const [roomType, setRoomType] = useState("All");
  const [sort, setSort] = useState("");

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

  let filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.location.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      roomType === "All" || room.type === roomType;

    return matchesSearch && matchesType;
  });

  if (sort === "low") {
    filteredRooms.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredRooms.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="container">

      <h1 className="section-title">Explore Our Hotels</h1>

      <p className="section-description">
        Find comfortable rooms and the perfect place
        for your next stay.
      </p>

      <div style={{
        display: "flex",
        gap: "15px",
        marginBottom: "30px",
        flexWrap: "wrap"
      }}>

        <input
          type="text"
          placeholder="Search hotels or locations"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            flex: "2",
            minWidth: "200px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        />

        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        >
          <option value="All">All Room Types</option>
          <option value="Standard">Standard</option>
          <option value="Deluxe">Deluxe</option>
          <option value="Suite">Suite</option>
          <option value="Luxury">Luxury</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        >
          <option value="">Sort By Price</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <p style={{ marginBottom: "20px", color: "#666" }}>
        Showing {filteredRooms.length} hotels
      </p>

      <div className="room-grid">

        {filteredRooms.length > 0 ? (
          filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))
        ) : (
          <p>No hotels available.</p>
        )}

      </div>

    </div>
  );
}

export default Rooms;
