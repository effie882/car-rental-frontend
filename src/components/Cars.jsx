import useFetch from "../hooks/useFetch";

export default function Cars() {
  const [cars, refresh] = useFetch("/cars");

  if (!cars) return <p>Loading...</p>;

  return (
    <div>
      <h2>Cars</h2>
      <button onClick={refresh}>Refresh</button>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Make</th><th>Model</th><th>Year</th><th>Plate</th><th>Available</th><th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {cars.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.make}</td>
              <td>{c.model}</td>
              <td>{c.year}</td>
              <td>{c.plate}</td>
              <td>{c.available ? "Yes" : "No"}</td>
              <td>{c.daily_rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
