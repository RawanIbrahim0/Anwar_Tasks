import { create } from "zustand";

export const useSStore = create((set, get) => ({
  user: {
    firstName: "",
    lastName: "",
    age: 0,
  },

  setFirstName: (firstName) =>
    set((state) => ({ user: { ...state.user, firstName } })),
  
  setLastName: (lastName) => set((state) => ({ user: { ...state.user, lastName } })),
  setFullName: () => {
    const { firstName, lastName } = get().user;
    return `${firstName} ${lastName}`;
  },

  setAge: (age) => set((state) => ({ user: { ...state.user, age } })),

  setUser: (user) => set({ user }),
}));
