import { useSelector } from 'react-redux';
import { ROLES } from '../utils/constants';

export const useRole = () => {
  const { userData } = useSelector((state) => state.auth);
  const role = userData?.role;
  
  return {
    role,
    isAdmin: role === ROLES.ADMIN,
    isManager: role === ROLES.MANAGER,
    isMember: role === ROLES.MEMBER,
  };
};