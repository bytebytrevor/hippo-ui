import { Navigate } from "react-router-dom";
import { isAuthenticated } from "./auth.service";

const AdminGaurd = ({ children }) => {
    if (!isAuthenticated()) {
        return <Navigate to="/admin/login" replace />
    }

    return children;
}

export default AdminGaurd;