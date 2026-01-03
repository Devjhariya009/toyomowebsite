import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRouter = () => {
  const isUser = useSelector((state) => state.user.response);

  // const isLoggedIn = Boolean(isUser && Object.keys(isUser).length && localStorage.getItem('token'));

  const isLoggedIn = useSelector((state) => state.user.response) && localStorage.getItem('user');

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRouter;
