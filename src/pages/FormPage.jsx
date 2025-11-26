import React, { useRef, useState } from "react";
import "../App.css";

const FormPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    contact: "",
    email: "",
  });

  const typingTimer = useRef(null); // store timer

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Clear previous timer
    clearTimeout(typingTimer.current);

    // set NewTimer
    typingTimer.current = setTimeout(() => {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }, 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allFilled = Object.values(formData).every((val) => val.trim() !== "");
    if (allFilled) {
      console.log("The FormData:", formData);
      setFormData({
        name: "",
        age: "",
        contact: "",
        email: "",
      });
    } else {
      alert("Please Filled All the Fileds befor Submitting ");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Type Your Name"
            onChange={handleChange}
            value={formData.name}
            name="name"
          />
        </div>
        <div className="input-container">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            placeholder="Type Your Age"
            onChange={handleChange}
            value={formData.age}
            name="age"
          />
        </div>
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Type Your Email"
            onChange={handleChange}
            value={formData.email}
            name="email"
          />
        </div>
        <div className="input-container">
          <label htmlFor="contact">Contact</label>
          <input
            type="text"
            id="contact"
            placeholder="Type Your Contact"
            onChange={handleChange}
            value={formData.contact}
            name="contact"
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormPage;
