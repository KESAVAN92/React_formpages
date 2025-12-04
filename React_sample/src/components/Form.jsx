import React, { useState, useContext } from 'react';
import { DataContext } from '../DataContext';

const Form = () => {
  const { addData } = useContext(DataContext);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    occupation: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addData({
      name: formData.name,
      age: parseInt(formData.age),
      occupation: formData.occupation
    });
    alert('Form submitted!');
    setFormData({ name: '', age: '', occupation: '' }); // Reset form
  };

  return (
    <div className="form">
      <h1>Contact Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="occupation">Occupation:</label>
          <input
            type="text"
            id="occupation"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
