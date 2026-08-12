import { uid } from "./utils";

export type PlanId = "free" | "pro" | "business";

export interface User {
  id: string;
  name: string;
  email: string;
  plan: PlanId;
  createdAt: string;
  company?: string;
}

export interface HubFile {
  id: string;
  name: string;
  size: number;
  pages?: number;
  tool: string;
  toolSlug: string;
  createdAt: string;
  favorite: boolean;
  status: "ready" | "processing";
}

export interface Usage {
  date: string;
  count: number;
}

const USER_KEY = "och.user";
const FILES_KEY = "och.files";
const USAGE_KEY = "och.usage";

export function readUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function writeUser(user: User | null) {
  if (typeof window === "undefined") return;
  if (!user) localStorage.removeItem(USER_KEY);
  else localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function readFiles(): HubFile[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FILES_KEY);
    return raw ? (JSON.parse(raw) as HubFile[]) : [];
  } catch {
    return [];
  }
}

export function writeFiles(files: HubFile[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(FILES_KEY, JSON.stringify(files.slice(0, 80)));
}

export function readUsage(): Usage {
  if (typeof window === "undefined") return { date: today(), count: 0 };
  try {
    const raw = localStorage.getItem(USAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Usage) : { date: today(), count: 0 };
    if (parsed.date !== today()) return { date: today(), count: 0 };
    return parsed;
  } catch {
    return { date: today(), count: 0 };
  }
}

export function writeUsage(usage: Usage) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USAGE_KEY, JSON.stringify(usage));
}

export function createUser(
  input: Pick<User, "name" | "email"> & { plan?: PlanId; company?: string }
): User {
  return {
    id: uid("usr"),
    name: input.name,
    email: input.email,
    plan: input.plan || "free",
    company: input.company,
    createdAt: new Date().toISOString(),
  };
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export const FREE_DAILY_LIMIT = 5;
export const FREE_MAX_BYTES = 15 * 1024 * 1024;
export const PRO_MAX_BYTES = 200 * 1024 * 1024;
