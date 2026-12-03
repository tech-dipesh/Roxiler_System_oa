export type Role = "ADMIN" | "USER" | "OWNER"
export const roleLabel: Record<Role, string> = { ADMIN: "Admin", USER: "Normal user", OWNER: "Store owner" }
export const home: Record<Role, string> = { ADMIN: "/admin", USER: "/stores", OWNER: "/owner" }
