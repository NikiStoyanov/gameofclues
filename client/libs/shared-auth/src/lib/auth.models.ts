export enum SystemRole {
  ADMINISTRATOR = 'Administrator',
  USER = 'User',
  DEVELOPER = 'Developer',
  TEAM_MEMBER = 'Team member',
  SUPERVISOR = 'Supervisor',
  CONTENT_CREATOR = 'Content creator',
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  loyaltyPoints: number;
  roles: string[];
  permissions: string[];
}
