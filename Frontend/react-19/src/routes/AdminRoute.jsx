// src/routes/AdminRoute.jsx
import { Navigate } from "react-router-dom";
import { isAdmin } from "../utils/auth";
import PropTypes from "prop-types";

const AdminRoute = ({ children }) => {
  return isAdmin() ? children : <Navigate to="/" />;
};

AdminRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AdminRoute;
 