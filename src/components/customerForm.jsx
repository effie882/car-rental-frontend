import { post } from "../api";

export default function CustomerForm({ onAdded }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const body = {
      name: form.name.value,
      phone: form.phone.value,
    };
    await post("/customers", body);
    form.reset();
    onAdded();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" required />
      <input name="phone" placeholder="Phone" />
      <button>Add</button>
    </form>
  );
}
