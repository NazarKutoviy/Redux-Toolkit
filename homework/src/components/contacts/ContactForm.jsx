import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addContact } from "./contactsSlice";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) return;

    const duplicate = contacts.find(
      (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (duplicate) {
      alert(`${trimmedName} вже є в контактах`);
      return;
    }

    dispatch(addContact(trimmedName, trimmedPhone));
    setName("");
    setPhone("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="label">
        Ім'я
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ім'я"
        />
      </label>
      <label className="label">
        Телефон
        <input
          className="input"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+380..."
        />
      </label>
      <button className="button" type="submit">
        Додати контакт
      </button>
    </form>
  );
}
