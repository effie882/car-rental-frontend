import useFetch from "../hooks/useFetch";
import CustomerForm from "./customerForm";

export default function Customers() {
  const [customers, refresh] = useFetch("/customers");

  if (!customers) return <p>Loading...</p>;

  return (
    <div>
      <h2>Customers</h2>
      <CustomerForm onAdded={refresh} />

      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Phone</th></tr>
        </thead>
        <tbody>
          {customers.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
