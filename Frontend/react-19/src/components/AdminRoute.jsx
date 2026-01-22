import { Navigate } from 'react-router-dom';
import { getStoredUser, isAdmin } from '../utils/auth';

const AdminRoute = ({ children }) => {
  const user = getStoredUser();

  if (!user || !user.token) {
    return <Navigate to="/login-signup" />;
  }

  if (!user.isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
};

import PropTypes from 'prop-types';

AdminRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AdminRoute;
