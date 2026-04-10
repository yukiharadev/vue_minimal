import type { RouteRecordRaw } from "vue-router";
import AuthLayout from "@/app/auth/AuthLayout.vue";

const AuthRoutes: RouteRecordRaw = {
  path: "/auth",
  component: AuthLayout,
  meta: {
    requiresAuth: false,
  },
  children: [
    {
      path: "sign-in",
      name: "SignIn",
      component: () => import("@/app/auth/features/sign-in/views/SignIn.vue"),
    },
    {
      path: "sign-up",
      name: "SignUp",
      component: () => import("@/app/auth/features/sign-up/views/SignUp.vue"),
    },
    {
      path: "forgot-password",
      name: "ForgotPassword",
      component: () => import("@/app/auth/features/forgot-password/views/ForgotPassword.vue"),
    },
  ],
};

export default AuthRoutes;
