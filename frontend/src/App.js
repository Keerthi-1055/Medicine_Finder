import React from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Login from "./components/Login";
import Register from "./components/Register";
import SearchPage from "./components/SearchPage";

function App() {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
