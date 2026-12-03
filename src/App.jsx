
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Navbar from "./components/Layout/Navbar";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import ViewRoadmap from "./components/ViewRoadmap";

import Landing from "./pages/Landing";
import CreateRoadmap from "./pages/CreateRoadmap";
import GeneratedRoadmap from "./pages/GeneratedRoadmap";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Explore from "./pages/Explore";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function WorkspaceLayout() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#18181b",
            color: "#fafafa",
            border: "1px solid #27272a",
            borderRadius: "12px",
          },
        }}
      />

      <Routes>

        {/* Public pages */}

        <Route element={<PublicLayout />}>

          <Route path="/" element={<Landing />} />

          <Route path="/about" element={<About />} />

          <Route path="/explore" element={<Explore />} />

          <Route path="/create" element={<CreateRoadmap />} />

          <Route
            path="/generated"
            element={<GeneratedRoadmap />}
          />

          <Route
            path="/roadmap/:id"
            element={<ViewRoadmap />}
          />

          <Route path="/not-found" element={<NotFound />} />

          <Route path="*" element={<NotFound />} />

        </Route>

        {/* Authentication pages */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected workspace */}

        <Route element={<WorkspaceLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/my-roadmaps"
            element={<Dashboard showAll />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}
