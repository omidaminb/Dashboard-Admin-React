import React from "react";
import { createBrowserRouter } from "react-router";
import Login from "./features/identity/components/login";
import Register from "./features/identity/components/register";
import IdentityLayout from "./layout/identity-layout";
import MainLayout from "./layout/main-layout/main-layout";
import Courses from "./pages/courses";
import ProtectedRoute from "./auth/protected-route";
import GuestRoute from "./auth/guest-route";
import CourseCategories from "./pages/course-categories";
import CourseDetails from "./features/courses/components/course-details";
import { LastPageProvider } from "./context/las-page-context/last-page-context";
import NotFound from "./components/not-found";
import UnhandleException from "./pages/unhandle-exception";
import { ActiveItemProvider } from "./context/active-item-context/active-item-context";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <LastPageProvider>
        <ActiveItemProvider>
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        </ActiveItemProvider>
      </LastPageProvider>
    ),
    errorElement: <UnhandleException />, //در بالاترین سطح روت تعریف باید بشود
    children: [
      {
        element: <Courses />,
        index: true,
      },
      {
        path: "course-categories",
        element: <CourseCategories />,
      },
      {
        path: "courses/:id",
        element: <CourseDetails />,
      },
    ],
  },
  {
    element: (
      <GuestRoute>
        <IdentityLayout />
      </GuestRoute>
    ),
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
