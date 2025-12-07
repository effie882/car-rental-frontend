import { useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Cars from "./components/Cars.jsx";
import Customers from "./components/Customers.jsx";
import Rentals from "./components/Rentals.jsx";
import "./style.css";

export default function App() {
  const [page, setPage] = useState("cars");

  return (
    <div className="container">
      <NavBar setPage={setPage} />

      {page === "cars" && <Cars />}
      {page === "customers" && <Customers />}
      {page === "rentals" && <Rentals />}
    </div>
  );
}
