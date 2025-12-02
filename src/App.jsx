import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleOnchange(e) {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
  }

  function onSubmit() {
    const data = {
      name: form.name,
      email: form.email,
      message: form.message,
    };
    console.log(data);

    const userData = JSON.stringify(data);

    localStorage.setItem("data", userData);
  }

  return (
    <div>
      <div className="mt-4">
        <h2>Name</h2>
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleOnchange}
        />
      </div>
      <div className="mt-4">
        <h2>Email</h2>

        <input
          name="email"
          type="text"
          value={form.value}
          onChange={handleOnchange}
        />
      </div>
      <div className="mt-4">
        <h2>Message</h2>
        <textarea
          name="message"
          type="text"
          value={form.message}
          onChange={handleOnchange}
        />
      </div>
      <div>
        <button onClick={onSubmit}>Submit</button>
      </div>
    </div>
  );
} 

export default App;
