import { logoutAdmin } from "../auth/auth.service";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={logout} className="border px-4 py-2">
          Logout
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="border p-4">Vehicles</div>
        <div className="border p-4">Bookings</div>
        <div className="border p-4">Customers</div>
      </div>
    </div>
  );
};

export default AdminDashboard;
