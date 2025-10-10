// src/components/auth/ProfileForm.jsx
import { useState } from "react";

export default function ProfileForm({ user, onSubmit }) {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nom :
        <input name="name" value={formData.name} onChange={handleChange} />
      </label>
      <label>
        Email :
        <input name="email" value={formData.email} onChange={handleChange} />
      </label>
      <label>
        Avatar URL :
        <input name="avatar" value={formData.avatar} onChange={handleChange} />
      </label>
      <button type="submit">Mettre à jour</button>
    </form>
  );
}