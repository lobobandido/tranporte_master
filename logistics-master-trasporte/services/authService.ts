
import { User, UserRole } from '../types';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Admin Principal',
    email: 'admin@logistics.com',
    role: UserRole.ADMIN,
    avatar: 'https://picsum.photos/seed/admin/200'
  },
  {
    id: '2',
    name: 'Supervisor Patio',
    email: 'supervisor@logistics.com',
    role: UserRole.SUPERVISOR,
    avatar: 'https://picsum.photos/seed/super/200'
  }
];

export const login = (email: string, password: string): User | null => {
  // Simple mock logic
  if (email === 'admin@logistics.com' && password === 'admin123') return MOCK_USERS[0];
  if (email === 'supervisor@logistics.com' && password === 'super123') return MOCK_USERS[1];
  return null;
};
