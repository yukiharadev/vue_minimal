import type { RouteRecordRaw } from "vue-router";
import MainLayout from "@/app/main/MainLayout.vue";

const MainRoutes: RouteRecordRaw = {
  path: "/",
  component: MainLayout,
  meta: {
    requiresAuth: false,
  },
  children: [
    {
      path: "/",
      name: "Home",
      component: () => import("@/app/main/features/home/views/Home.vue"),
    },
    {
      path: "/categories",
      name: "Categories",
      component: () => import("@/app/main/features/category/views/Category.vue"),
    },
    {
      path: "/profile",
      name: "Profile",
      component: () => import("@/app/main/features/profile/views/Profile.vue"),
    },
  ],
};

export default MainRoutes;
