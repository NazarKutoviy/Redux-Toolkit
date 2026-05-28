import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "./filterSlice";

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filter);

  return (
    <label className="filter-label">
      Пошук контактів
      <input
        className="filter-input"
        value={filter}
        onChange={(e) => dispatch(setFilter(e.target.value))}
        placeholder="Введи ім'я для пошуку"
      />
    </label>
  );
}
