export type StaffMember = {
  id: string;
  name: string;
  role: "Kasir" | "Dapur" | "Supervisor" | "Owner";
  shift: string;
  status: "Online" | "Break" | "Offline";
  lastActivity: string;
  access: string[];
};
