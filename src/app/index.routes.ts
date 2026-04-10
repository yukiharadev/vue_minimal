import { createRouter, createWebHistory } from "vue-router";
import AuthRoutes from "@/app/auth/auth.routes";
import MainRoutes from "@/app/main/main.routes";
import AdminRoutes from "@/app/admin/admin.routes";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    AuthRoutes,
    MainRoutes,
    AdminRoutes,
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/app/_errors/NotFound.vue"),
    },
  ],
});

router.beforeEach((_to, _from, next) => {
  next();
});

export default router;
