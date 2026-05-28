import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeContact } from "./contactsSlice";

export default function ContactsList() {
  const contacts = useSelector((state) => state.contacts);
  const filter = useSelector((state) => state.filter);
  const dispatch = useDispatch();

  const normalizedFilter = filter.toLowerCase();
  const visibleContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(normalizedFilter)
  );

  if (visibleContacts.length === 0) {
    return <p className="empty">Немає контактів</p>;
  }

  return (
    <ul className="list">
      {visibleContacts.map(({ id, name, phone }) => (
        <li key={id} className="item">
          <span className="info">
            <strong>{name}</strong>: {phone}
          </span>
          <button
            className="delete"
            onClick={() => dispatch(removeContact(id))}
          >
            Видалити
          </button>
        </li>
      ))}
    </ul>
  );
}
