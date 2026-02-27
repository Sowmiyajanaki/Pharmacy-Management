import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./MedicineList.css";

function MedicineList() {
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({
    name: "",
    manufacturer: "",
    quantity: "",
    price: "",
    expiryDate: ""
  });
  const [editId, setEditId] = useState(null);

  const api = "http://localhost:8080/api/medicines";

  const loadMedicines = () => {
    axios.get(api).then((res) => setMedicines(res.data));
  };

  useEffect(() => {
    loadMedicines();
  }, []);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isExpired = (date) => new Date(date) < new Date();

  const addMedicine = () => {
    if (!form.name || !form.manufacturer || !form.quantity || !form.price || !form.expiryDate) {
      toast.warning("Please fill all fields!");
      return;
    }

    axios.post(api, form).then(() => {
      toast.success("Medicine added!");
      setForm({ name: "", manufacturer: "", quantity: "", price: "", expiryDate: "" });
      loadMedicines();
    });
  };

  const deleteMedicine = (id) => {
    axios.delete(`${api}/${id}`).then(() => {
      toast.info("Medicine deleted.");
      loadMedicines();
    });
  };

  const startEdit = (medicine) => {
    setEditId(medicine.id);
    setForm({ ...medicine });
  };

  const updateMedicine = () => {
    if (!form.name || !form.manufacturer || !form.quantity || !form.price || !form.expiryDate) {
      toast.warning("Please fill all fields!");
      return;
    }

    axios.put(`${api}/${editId}`, form).then(() => {
      toast.success("Medicine updated!");
      setEditId(null);
      setForm({ name: "", manufacturer: "", quantity: "", price: "", expiryDate: "" });
      loadMedicines();
    });
  };

  return (
    <div className="container">
      <h2>Medicine Management</h2>

      <div className="form-group">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleInputChange}
        />
        <input
          name="manufacturer"
          placeholder="Manufacturer"
          value={form.manufacturer}
          onChange={handleInputChange}
        />
        <input
          name="quantity"
          placeholder="Quantity"
          type="number"
          value={form.quantity}
          onChange={handleInputChange}
        />
        <input
          name="price"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={handleInputChange}
        />
        <input
          name="expiryDate"
          type="date"
          value={form.expiryDate}
          onChange={handleInputChange}
        />

        {editId ? (
          <button onClick={updateMedicine}>Update Medicine</button>
        ) : (
          <button onClick={addMedicine}>Add Medicine</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Manufacturer</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
            <th>Expiry Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((med) => (
            <tr key={med.id} className={isExpired(med.expiryDate) ? "expired" : ""}>
              <td>{med.name}</td>
              <td>{med.manufacturer}</td>
              <td>{med.quantity}</td>
              <td>{med.price}</td>
              <td>{med.expiryDate}</td>
              <td>
                <button className="edit" onClick={() => startEdit(med)}>Edit</button>
                <button className="delete" onClick={() => deleteMedicine(med.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ToastContainer position="top-center" />
    </div>
  );
}

export default MedicineList;
