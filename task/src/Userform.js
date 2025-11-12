import React, { useEffect, useState } from "react";
export default function Userform() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    qualification: "",
  });

  const [data, setData] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [editId, setEditId] = useState(null); 


  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("formData")) ;
    setData(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(data));
  }, [data]);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      const updated = data.map((item) =>
        item.id === editId ? { ...item, ...form } : item);
      setData(updated);
      setEditId(null); 
    } 
    else {
      const newEntry = { id: Date.now(), ...form };
      setData([newEntry, ...data]);
    }
    setForm({ name: "", age: "", email: "", phone: "", qualification: "" });
    setShowTable(true);
  };
  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const handleupdate = (id) => {
    const selected = data.find((item) => item.id === id);
    setForm({
      name: selected.name,
      age: selected.age,
      email: selected.email,
      phone: selected.phone,
      qualification: selected.qualification,
    });
    setEditId(id); 
    setShowTable(false); 
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>User Form</h3>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div>
          <label>Username : </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
          />
        </div>
        <div>
          <label> Age: </label>
          <input
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
          />
        </div>
        <div>
          <label> Email: </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>
        <div>
          <label> Phone : </label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <button type="submit">
            {editId ? "Update" : "Save"}
          </button>
        </div>
      </form>

      {showTable && (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "80%" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="5">No records found</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={{
                        backgroundColor: "red",
                        color: "white",
                      }}
                    >
                      Delete
                    </button>
                    <button
                      style={{
                        backgroundColor: "green",
                        color: "white",
                        marginLeft: "10px",
                      }}
                      onClick={() => handleupdate(item.id)}
                    >
                      Edit
                    </button>
                    <button  style={{
                        backgroundColor: "blue",
                        color: "white",
                        marginLeft: "10px",
                      }} >  Click </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
