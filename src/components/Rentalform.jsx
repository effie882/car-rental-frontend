import { post } from "../api";

export default function RentalForm({ customers, cars, onAdded }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const body = {
      customer_id: form.customer.value,
      car_id: form.car.value,
      days: form.days.value || 1,
    };

    const res = await post("/rentals", body);
    if (res.error) alert(res.error);

    onAdded();
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="customer">
        {customers.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select name="car">
        {cars.map(c => (
          <option key={c.id} value={c.id} disabled={!c.available}>
            {c.make} {c.model} ({c.plate}) {c.available ? "" : "[unavailable]"}
          </option>
        ))}
      </select>

      <input name="days" type="number" min="1" defaultValue="1" />
      <button>Rent</button>
    </form>
  );
}
