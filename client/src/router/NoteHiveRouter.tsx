import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Layout from "../components/layout/Layout";
import Home from "../pages/Home";
import SignIn from "../pages/SignIn";
import NoteList from "../components/NoteList";
import SignUp from "../pages/SignUp";
import { useAuthContext } from "../contexts/authContext";

function NoteHiveRouter() {
  const { isAuthenticated } = useAuthContext();

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: isAuthenticated ? <NoteList /> : <Navigate to={"sign-up"} />,
        },
        {
          path: "/note-list",
          element: isAuthenticated ? <Home /> : <Navigate to={"sign-up"} />,
        },
      ],
    },
    {
      path: "sign-In",
      element: isAuthenticated ? <Navigate to={"/"} /> : <SignIn />,
    },
    {
      path: "sign-up",
      element: isAuthenticated ? <Navigate to={"/"} /> : <SignIn />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default NoteHiveRouter;
