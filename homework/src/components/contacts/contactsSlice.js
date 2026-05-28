import { createSlice, nanoid } from "@reduxjs/toolkit";

const contactsSlice = createSlice({
  name: "contacts",
  initialState: [],
  reducers: {
    addContact: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(name, phone) {
        return {
          payload: {
            id: nanoid(),
            name,
            phone,
          },
        };
      },
    },
    removeContact(state, action) {
      return state.filter((contact) => contact.id !== action.payload);
    },
    replaceAll(state, action) {
      return action.payload;
    },
  },
});

export const { addContact, removeContact, replaceAll } = contactsSlice.actions;
export default contactsSlice.reducer;
