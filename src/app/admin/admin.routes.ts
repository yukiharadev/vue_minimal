import type { RouteRecordRaw } from "vue-router";
import AdminLayout from "@/app/admin/AdminLayout.vue";

const AdminRoutes: RouteRecordRaw = {
  path: "/admin",
  component: AdminLayout,
  meta: {
    requiresAuth: true,
    roles: ["admin"],
  },
  children: [
    {
      path: "",
      name: "Dashboard",
      component: () => import("@/app/admin/features/dashboard/views/Dashboard.vue"),
    },
    {
      path: "profile",
      name: "AdminProfile",
      component: () => import("@/app/admin/features/profile/views/AdminProfile.vue"),
    },
  ],
};

export default AdminRoutes;
