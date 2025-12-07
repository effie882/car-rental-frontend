export default function NavBar({ setPage }) {
    return (
      <nav className="navbar">
        <button onClick={() => setPage("cars")}>Cars</button>
        <button onClick={() => setPage("customers")}>Customers</button>
        <button onClick={() => setPage("rentals")}>Rentals</button>
      </nav>
    );
  }
  