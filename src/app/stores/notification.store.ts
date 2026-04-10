import { defineStore } from "pinia";

const useNotificationStore = defineStore("notification", {
  state: () => ({
    notifications: [] as { id: string; message: string; type: string }[],
  }),
  actions: {
    add(notification: { id: string; message: string; type: string }) {
      this.notifications.push(notification);
    },
    remove(id: string) {
      this.notifications = this.notifications.filter((n) => n.id !== id);
    },
  },
  getters: {
    getNotifications: (state) => state.notifications,
  },
});

export default useNotificationStore;
