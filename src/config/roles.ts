export const ROLES = {
  CUSTOMER: "CUSTOMER",
  PROFESSIONAL: "PROFESSIONAL",
  ADMIN: "ADMIN",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_HOME: Record<Role, string> = {
  CUSTOMER: "/customer",
  PROFESSIONAL: "/professional",
  ADMIN: "/admin",
};

export const PROTECTED_PREFIXES: Record<Role, string[]> = {
  CUSTOMER: ["/customer"],
  PROFESSIONAL: ["/professional"],
  ADMIN: ["/admin"],
};
