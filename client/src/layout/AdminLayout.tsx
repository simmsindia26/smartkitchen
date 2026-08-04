import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Outlet />
    </div>
  );
};

export default AdminLayout;