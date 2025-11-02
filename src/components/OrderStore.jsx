import { create } from "zustand";

export const useOrderStore = create((set, get) => ({
  orders: [],

  addOrder: (order) => {
    const newOrder = {
      ...order,
      status: "New Order",
      id: Date.now(),
    };

    set((state) => ({
      orders: [...state.orders, newOrder],
    }));

    get().autoUpdateStatus(newOrder.id);
  },

  updateStatus: (id, newStatus) => {
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status: newStatus } : o
      ),
    }));
  },

  autoUpdateStatus: (id) => {
    const timeSteps = [
      { after: 5000, status: "Preparing" }, 
      { after: 10000, status: "Ready for Delivery" },
      { after: 15000, status: "Delivered" },
    ];

    timeSteps.forEach((step) => {
      setTimeout(() => {
        const order = get().orders.find((o) => o.id === id);
        if (order && order.status !== "Delivered") {
          get().updateStatus(id, step.status);
        }
      }, step.after);
    });
  },
}));
