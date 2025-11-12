import React, { useEffect, useState } from "react";

function UserForm() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    color: "#ffffff",
  });

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showTable, setShowTable] = useState(false);
  const [activeRow, setActiveRow] = useState(null);
  useEffect(() => {
    const getData = localStorage.getItem("users");
    if (getData) {
      setUsers(JSON.parse(getData));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      const updateList = users.map((u) =>
        u.id === editId ? { ...u, ...form } : u
      );
      setUsers(updateList);
      setEditId(null);
    } else {
      const newData = { id: Date.now(), ...form };
      setUsers([newData, ...users]);
    }

    setForm({
      name: "",
      age: "",
      email: "",
      phone: "",
      color: "#ffffff",
    });
    setShowTable(true);
  };

  const handleEdit = (id) => {
    const selected = users.find((u) => u.id === id);
    if (selected) {
      setForm(selected);
      setEditId(id);
      setShowTable(false);
    }
  };

  const handleDelete = (id) => {
    const filtered = users.filter((u) => u.id !== id);
    setUsers(filtered);
  };

  const handleClick = (id) => {
    setActiveRow(id === activeRow ? null : id)
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Form</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <label>Name : </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Age : </label>
          <input
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter age"
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Email : </label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Phone : </label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone"
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label> Color : </label>
          <input
            type="color"
            name="color"
            value={form.color}
            onChange={handleChange}
      
          />
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          {editId ? "Update" : "Save"}
        </button>
      </form>

      {showTable && users.length > 0 && (
        <table
          border="1"
          style={{ width: "80%",}}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Color</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item) => (
              <tr
                key={item.id}
                style={{
                  backgroundColor:
                    activeRow === item.id ? item.color : "transparent",
                }}
              >
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: item.color,
                      margin: "auto",
                    }}
                  ></div>
                </td>
                <td>
                  <button
                    onClick={() => handleEdit(item.id)}
                    style={{
                      background: "green",
                      color: "white",
                      marginRight: 5,
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      background: "red",
                      color: "white",
                      marginRight: 5,
                    }}
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleClick(item.id)}
                    style={{
                      background: "blue",
                      color: "white",
                    }}
                  >
                    Click
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserForm;
