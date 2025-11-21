// src/components/FormulaireContact.jsx
import { useState } from "react";
import './FormulaireContact.css';

function FormulaireContact() {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    /* Les crochets [] servent à utiliser une variable comme nom de propriété. */
    setForm({ ...form, [e.target.name]: e.target.value });
    /* console.log(form); */
  };
  const handleAvatar = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, avatar: file, avatarPreview: URL.createObjectURL(file) });
    console.log(file);
  };

  const handlePDF = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, [e.target.name]: file.name, cv: file });
    console.log(file);
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Envoi du formulaire", form);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Ajouter un Contact</h2>

        <label>Nom :</label>
        <input type="text" name="name" onChange={handleChange} />
        <label>Email :</label>
        <input type="email" name="email" onChange={handleChange} />
        <label>Téléphone :</label>
        <input type="text" name="phone" onChange={handleChange} />
        <label>Pays :</label>
        <select name="country" onChange={handleChange}>
          <option value="">-- Choisir --</option>
          <option value="Tunisie">Tunisie</option>
          <option value="France">France</option>
          <option value="Algérie">Algérie</option>
        </select>
        <label>Notes :</label>
        <textarea name="notes" onChange={handleChange}></textarea>
        {form.avatarPreview && <img src={form.avatarPreview} width="120" />}
        <label>Photo de profil :</label>
        <input type="file" accept="image/*" onChange={handleAvatar} />

        <label>CV (PDF) :</label>
        <input type="file" name="cv" accept="application/pdf" onChange={handlePDF} />


        <button type="submit">Ajouter</button>
      </form>

      <pre>{JSON.stringify(form, null, 1)}</pre>
    </div>
  );
}

export default FormulaireContact;
