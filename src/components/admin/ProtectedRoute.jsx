import { Navigate, Outlet } from "react-router-dom";
import { isAuthed } from "@/lib/auth";

const ProtectedRoute = () => {
  if (!isAuthed()) {
    return <Navigate to="/admin/login" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;
