export type UserRole = 'Administrator' | 'Broker' | 'Agent' | 'Viewer';

export type UserStatus = 'Active' | 'Away' | 'Inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
  properties?: number;
  salesYTD?: number;
  accessLevel?: string;
  lastLogin?: string;
}
