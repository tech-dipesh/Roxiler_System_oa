import "@/globals.css"
import { lazy, StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"
import App from "@/App"
import Account from "@/auth/Account"
import { Guard } from "@/auth/Guard"
import Home from "@/auth/Home"
import Login from "@/auth/Login"
import Signup from "@/auth/Signup"
import ErrorPage from "@/ui/ErrorPage"
import { Shell } from "@/ui/Shell"
const AdminDashboard = lazy(() => import("@/admin/Dashboard"))
const AdminUsers = lazy(() => import("@/admin/Users"))
const UserDetail = lazy(() => import("@/admin/UserDetail"))
const AddUser = lazy(() => import("@/admin/AddUser"))
const AdminStores = lazy(() => import("@/admin/Stores"))
const AddStore = lazy(() => import("@/admin/AddStore"))
const UserStores = lazy(() => import("@/stores/Stores"))
const OwnerDashboard = lazy(() => import("@/owner/Dashboard"))
const router = createBrowserRouter([
  { path: "/", element: <App />, errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { element: <Guard />, children: [
        { element: <Shell />, children: [
          { path: "account", element: <Account /> },
          { element: <Guard roles={["ADMIN"]} />, children: [
            { path: "admin", children: [
              { index: true, element: <AdminDashboard /> },
              { path: "users", children: [ { index: true, element: <AdminUsers /> }, { path: "new", element: <AddUser /> }, { path: ":id", element: <UserDetail /> } ] },
              { path: "stores", children: [ { index: true, element: <AdminStores /> }, { path: "new", element: <AddStore /> } ] },
            ] },
          ] },
          { element: <Guard roles={["USER"]} />, children: [ { path: "stores", element: <UserStores /> } ] },
          { element: <Guard roles={["OWNER"]} />, children: [ { path: "owner", element: <OwnerDashboard /> } ] },
        ] },
      ] },
    ],
  },
])
createRoot(document.getElementById("root")!).render(<StrictMode> <RouterProvider router={router} /> </StrictMode>)
