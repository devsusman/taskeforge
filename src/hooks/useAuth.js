import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, userData, isAuthenticated, loading } = useSelector((state) => state.auth);
  return { user, userData, isAuthenticated, loading, role: userData?.role };
};