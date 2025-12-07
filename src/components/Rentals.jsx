import useFetch from "../hooks/useFetch";
import { post } from "../api";
import RentalForm from "./Rentalform";

export default function Rentals() {
  const [rentals, refreshRentals] = useFetch("/rentals");
  const [customers] = useFetch("/customers");
  const [cars] = useFetch("/cars");

  if (!rentals || !customers || !cars) return <p>Loading...</p>;

  async function returnCar(id) {
    await post(`/rentals/${id}/return`, {});
    refreshRentals();
  }

  return (
    <div>
      <h2>Rentals</h2>

      <RentalForm
        customers={customers}
        cars={cars}
        onAdded={refreshRentals}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Customer</th><th>Car</th><th>Start</th><th>End</th><th>Total</th><th></th>
          </tr>
        </thead>
        <tbody>
          {rentals.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.customer_name}</td>
              <td>{r.car_plate}</td>
              <td>{new Date(r.start_date).toLocaleString()}</td>
              <td>{r.end_date ? new Date(r.end_date).toLocaleString() : "-"}</td>
              <td>{r.total_price}</td>
              <td>
                {!r.end_date && (
                  <button onClick={() => returnCar(r.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
