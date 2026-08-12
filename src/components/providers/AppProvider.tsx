"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUser,
  FREE_DAILY_LIMIT,
  type HubFile,
  type PlanId,
  readFiles,
  readUsage,
  readUser,
  type User,
  writeFiles,
  writeUsage,
  writeUser,
} from "@/lib/storage";

interface AppState {
  user: User | null;
  ready: boolean;
  files: HubFile[];
  usageCount: number;
  dailyLimit: number;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (input: {
    name: string;
    email: string;
    password: string;
    plan?: PlanId;
    company?: string;
  }) => { ok: boolean; error?: string };
  logout: () => void;
  continueAsGuest: () => void;
  updateUser: (patch: Partial<User>) => void;
  addFile: (file: Omit<HubFile, "id" | "createdAt" | "favorite" | "status">) => HubFile;
  toggleFavorite: (id: string) => void;
  removeFile: (id: string) => void;
  bumpUsage: () => boolean;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [files, setFiles] = useState<HubFile[]>([]);
  const [usageCount, setUsageCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(readUser());
    setFiles(readFiles());
    setUsageCount(readUsage().count);
    setReady(true);
  }, []);

  const persistUser = useCallback((next: User | null) => {
    setUser(next);
    writeUser(next);
  }, []);

  const persistFiles = useCallback((next: HubFile[]) => {
    setFiles(next);
    writeFiles(next);
  }, []);

  const login = useCallback((email: string, password: string) => {
    if (!email.includes("@") || password.length < 6) {
      return { ok: false, error: "Enter a valid email and a password with 6+ characters." };
    }
    const existing = readUser();
    if (existing && existing.email.toLowerCase() === email.toLowerCase()) {
      persistUser(existing);
      return { ok: true };
    }
    persistUser(
      createUser({
        name: email.split("@")[0].replace(/[._-]/g, " "),
        email,
      })
    );
    return { ok: true };
  }, [persistUser]);

  const register = useCallback(
    (input: {
      name: string;
      email: string;
      password: string;
      plan?: PlanId;
      company?: string;
    }) => {
      if (!input.name.trim() || !input.email.includes("@") || input.password.length < 6) {
        return { ok: false, error: "Name, a valid email, and a 6+ character password are required." };
      }
      persistUser(
        createUser({
          name: input.name.trim(),
          email: input.email.trim(),
          plan: input.plan,
          company: input.company,
        })
      );
      return { ok: true };
    },
    [persistUser]
  );

  const logout = useCallback(() => persistUser(null), [persistUser]);

  const continueAsGuest = useCallback(() => {
    persistUser(
      createUser({
        name: "Guest Workspace",
        email: "guest@converterhub.local",
      })
    );
  }, [persistUser]);

  const updateUser = useCallback(
    (patch: Partial<User>) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...patch };
        writeUser(next);
        return next;
      });
    },
    []
  );

  const addFile = useCallback(
    (file: Omit<HubFile, "id" | "createdAt" | "favorite" | "status">) => {
      const entry: HubFile = {
        ...file,
        id: `file_${Math.random().toString(36).slice(2, 10)}`,
        createdAt: new Date().toISOString(),
        favorite: false,
        status: "ready",
      };
      persistFiles([entry, ...files].slice(0, 80));
      return entry;
    },
    [files, persistFiles]
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      persistFiles(files.map((f) => (f.id === id ? { ...f, favorite: !f.favorite } : f)));
    },
    [files, persistFiles]
  );

  const removeFile = useCallback(
    (id: string) => persistFiles(files.filter((f) => f.id !== id)),
    [files, persistFiles]
  );

  const bumpUsage = useCallback(() => {
    const current = readUsage();
    const plan = user?.plan || "free";
    if (plan === "free" && current.count >= FREE_DAILY_LIMIT) return false;
    const next = { date: current.date, count: current.count + 1 };
    writeUsage(next);
    setUsageCount(next.count);
    return true;
  }, [user]);

  const value = useMemo<AppState>(
    () => ({
      user,
      ready,
      files,
      usageCount,
      dailyLimit: user?.plan === "free" || !user ? FREE_DAILY_LIMIT : Infinity,
      login,
      register,
      logout,
      continueAsGuest,
      updateUser,
      addFile,
      toggleFavorite,
      removeFile,
      bumpUsage,
    }),
    [
      user,
      ready,
      files,
      usageCount,
      login,
      register,
      logout,
      continueAsGuest,
      updateUser,
      addFile,
      toggleFavorite,
      removeFile,
      bumpUsage,
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
