import { createBrowserRouter, redirect } from "react-router";
import { isAuthenticated } from "./api/authApi";
import { inquiriesLoader } from "./api/inquiryApi";
import Admin, { AdminErrorBoundary } from "./pages/Admin";
import Home from "./pages/Home";
import InquiryForm from "./pages/InquiryForm";
import Login from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/form",
    Component: InquiryForm,
  },
  {
    path: "/admin",
    loader: inquiriesLoader,
    Component: Admin,
    ErrorBoundary: AdminErrorBoundary,
  },
  {
    path: "/admin/login",
    loader: () => {
      if (isAuthenticated()) {
        throw redirect("/admin");
      }
      return null;
    },
    Component: Login
  },
]);

