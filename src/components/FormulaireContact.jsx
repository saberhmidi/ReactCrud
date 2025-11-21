// src/components/FormulaireContact.jsx
import { useState } from "react";
import './FormulaireContact.css';
function FormulaireContact() {
    const [form, setForm] = useState({});
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleAvatar = (e) => {
        const file = e.target.files[0];
        setForm({ ...form, avatar: file, avatarPreview: URL.createObjectURL(file) });
    };
    const handlePDF = (e) => {
        setForm({ ...form, cv: e.target.files[0].name });
        console.log("Fichier sélectionné " , e.target.files[0].name);
    };
    // Empêcher le rechargement et afficher les données envoyées
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Données envoyées :", form);
        alert("Contact ajouté avec succès !");
    };
    return (
        <div>
            <h2>Ajouter un Contact</h2>
            <form onSubmit={handleSubmit}>
                <label>Nom :</label>
                <input type="text" name="name" onChange={handleChange} />
                <label>Email :</label>
                <input type="email" name="email" onChange={handleChange} />
                <label>Téléphone :</label>
                <input type="text" name="phone" onChange={handleChange} />
                <label>Date de naissance :</label>
                <input type="date" name="birthdate" onChange={handleChange} />
                <label>Pays :</label>
                <select name="country" onChange={handleChange}>
                    <option value="">-- Choisir --</option>
                    <option value="Tunisie">Tunisie</option>
                    <option value="France">France</option>
                    <option value="Algérie">Algérie</option>
                </select>
                <label>Notes :</label>
                <textarea name="notes" onChange={handleChange}></textarea>
                <label>Photo de profil :</label>

                <input type="file" accept="image/*" onChange={handleAvatar} />
                {form.avatarPreview && <img src={form.avatarPreview} width="120" />}
                <label>CV (PDF) :</label>
                <input type="file" accept="application/pdf" onChange={handlePDF} />
                <button type="submit">Ajouter</button>
            </form>
            <pre>{JSON.stringify(form, null, 2)}</pre>
        </div>
    );
}
export default FormulaireContact;