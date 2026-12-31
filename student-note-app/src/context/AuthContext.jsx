import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const DEMO_USERS_KEY = "student_note_app_demo_users_v1";
const DEMO_SESSION_KEY = "student_note_app_demo_session_v1";

function readDemoUsers() {
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDemoUsers(users) {
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const rawSession = localStorage.getItem(DEMO_SESSION_KEY);
      if (rawSession) {
        const parsedUser = JSON.parse(rawSession);
        if (parsedUser && parsedUser.id && parsedUser.email) {
          setUser(parsedUser);
        }
      }
    } catch {
      localStorage.removeItem(DEMO_SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  function registerDemo({ name, email }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readDemoUsers();

    const existing = users.find((u) => u.email === normalizedEmail);
    if (existing) {
      return { ok: false, error: "An account with this email already exists in this demo." };
    }

    const newUser = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: name.trim(),
      email: normalizedEmail,
    };

    saveDemoUsers([...users, newUser]);
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return { ok: true, user: newUser };
  }

  function loginDemo({ email }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readDemoUsers();
    const existing = users.find((u) => u.email === normalizedEmail);

    if (!existing) {
      return {
        ok: false,
        error: "No demo account found for that email. Please register first.",
      };
    }

    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(existing));
    setUser(existing);
    return { ok: true, user: existing };
  }

  function logout() {
    localStorage.removeItem(DEMO_SESSION_KEY);
    setUser(null);
  }

  const value = {
    user,
    isLoading,
    registerDemo,
    loginDemo,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
