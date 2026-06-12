import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("New");
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/leads");
      setLeads(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addLead = async () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/leads", {
        name,
        email,
        status,
      });

      setLeads([...leads, res.data]);
      setName("");
      setEmail("");
      setStatus("New");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1>🚀 Mini CRM Dashboard</h1>

      <input
  type="text"
  placeholder="Enter Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<input
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
      <br /><br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>New</option>
        <option>Contacted</option>
        <option>Converted</option>
      </select>

      <br /><br />

      <button onClick={addLead}>
        Add Lead
      </button>

      <hr />

      <h2>Lead List</h2>

      {leads.map((lead, index) => (
        <div key={index}>
          <p>
            {lead.name} - {lead.email} - {lead.status}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
