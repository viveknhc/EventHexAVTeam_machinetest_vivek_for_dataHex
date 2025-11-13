// src/LayoutRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Sessions from "../pages/Sessions";
import Golive from "../pages/GoLive";
import ProtectedRoute from "../components/ProtectedRoute";
import Navbar from "../components/Navbar";

const LayoutRoutes = () => (
     <Routes>
    <Route path="/" element={<Login />} />
    <Route
      path="/sessions"
      element={
        <ProtectedRoute>
          <Navbar />
          <Sessions />
        </ProtectedRoute>
      }
    />

      <Route
      path="/go-live"
      element={
        <ProtectedRoute>
          <Navbar />
          <Golive />
        </ProtectedRoute>
      }
    />
   
  </Routes>
);

export default LayoutRoutes;
