import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/submit", {
        name: name,
      });
      alert("Data sent!");
      console.log("Data", name);
      setName("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>Simple Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;