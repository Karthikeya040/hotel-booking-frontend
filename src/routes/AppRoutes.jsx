
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Rooms from "../pages/Rooms";
import RoomDetails from "../pages/RoomDetails";
import AddRoom from "../pages/AddRoom";
import EditRoom from "../pages/EditRoom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Wishlist from "../pages/Wishlist";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/rooms" element={<Rooms />} />

      <Route path="/rooms/:id" element={<RoomDetails />} />

      <Route
        path="/add-room"
        element={
          <ProtectedRoute>
            <AddRoom />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-room/:id"
        element={
          <ProtectedRoute>
            <EditRoom />
          </ProtectedRoute>
        }
      />

      <Route path="/wishlist" element={<Wishlist />} />

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />

      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}

export default AppRoutes;
