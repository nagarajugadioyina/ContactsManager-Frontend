import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://contactsmanager-backend-ct70.onrender.com/contacts";

function App() {
  const [contacts, setContacts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch all contacts
  const loadContacts = async () => {
    try {
      const response = await axios.get(API_URL);
      setContacts(response.data);
    } catch (error) {
      console.error("Error loading contacts:", error);
      alert("Unable to load contacts. Check backend connection.");
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update contact
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        alert("Contact updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        alert("Contact added successfully!");
      }

      resetForm();
      loadContacts();

    } catch (error) {
      console.error("Error saving contact:", error);
      alert("Unable to save contact.");
    }
  };

  // Edit contact
  const editContact = (contact) => {
    setFormData({
      name: contact.name || "",
      phone: contact.phone || "",
      email: contact.email || ""
    });

    setEditingId(contact.id);
  };

  // Delete contact
  const deleteContact = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        alert("Contact deleted successfully!");
        loadContacts();
      } catch (error) {
        console.error("Error deleting contact:", error);
        alert("Unable to delete contact.");
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: ""
    });

    setEditingId(null);
  };

  return (
    <div className="container">

      <h1>Contacts Manager</h1>
      <p className="subtitle">Manage your contacts easily</p>

      <div className="form-container">

        <h2>{editingId ? "Update Contact" : "Add New Contact"}</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? "Update Contact" : "Add Contact"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      <div className="table-container">

        <h2>Contact List</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {contacts.length === 0 ? (
              <tr>
                <td colSpan="5">No contacts found</td>
              </tr>
            ) : (

              contacts.map((contact) => (

                <tr key={contact.id}>
                  <td>{contact.id}</td>
                  <td>{contact.name}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.email}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editContact(contact)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteContact(contact.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;