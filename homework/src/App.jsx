import React from "react";
import "./App.css";
import ContactForm from "./components/contacts/ContactForm";
import ContactsList from "./components/contacts/ContactsList";
import Filter from "./components/filter/Filter";

export default function App() {
  return (
    <div className="container">
      <h1 className="title">Книга контактів</h1>
      <ContactForm />
      <h2 className="subtitle">Контакти</h2>
      <Filter />
      <ContactsList />
    </div>
  );
}
