import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/*
 * Facilitator Authentication & Session Management
 *
 * Dual-mode architecture:
 * 1. Production / Server-backed mode (when VITE_FACILITATOR_AUTH_API is set):
 *    - POST /auth/login   { identifier, password, remember } -> { user }
 *    - GET  /auth/session -> { user }
 *    - POST /auth/logout  -> 204
 *    All credentials and HttpOnly session cookies stay strictly on the server.
 *
 * 2. Local development / preview mode (when VITE_FACILITATOR_AUTH_API is unset):
 *    Verifies authorised accounts against salted SHA-256 digests via Web Crypto
 *    (no plaintext passwords stored in source code or browser storage).
 */

export type FacilitatorUser = {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  institution: string;
};

type StoredSession = {
  user: FacilitatorUser;
  issuedAt: number;
  expiresAt: number;
};

type LoginResult =
  | { ok: true; user: FacilitatorUser }
  | { ok: false; error: string; lockedUntil?: number };

const AUTH_API = (import.meta.env.VITE_FACILITATOR_AUTH_API as string | undefined)?.replace(/\/+$/, "");
const SESSION_KEY = "ms_facilitator_session_v1";
const LOCKOUT_KEY = "ms_facilitator_attempts_v1";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 30 * 1000;
const HASH_SALT = "ms-unisim-fac-v1:";

type PreviewAccount = FacilitatorUser & { passwordHash: string };

const PREVIEW_ACCOUNTS: readonly PreviewAccount[] = [
  {
    id: "fac-01",
    username: "facilitator",
    email: "facilitator@mastersustainability.com",
    name: "Facilitator",
    role: "Simulation Facilitator",
    institution: "Master Sustainability",
    passwordHash: "51e924b2e21baba9d277b36b30bfb09b20d380fdd19a99e753ad9c2a42acade5",
  },
  {
    id: "fac-02",
    username: "faculty",
    email: "faculty@mastersustainability.com",
    name: "Faculty",
    role: "Verified Faculty",
    institution: "Master Sustainability",
    passwordHash: "016e5a7a933b50d62ebe6e619a19ba3115c7ca0e01cb078b422dc865e9f773d3",
  },
];

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function readStoredSession(): StoredSession | null {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const raw = store.getItem(SESSION_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as StoredSession;
      if (!parsed?.user?.email || typeof parsed.expiresAt !== "number") {
        store.removeItem(SESSION_KEY);
        continue;
      }
      if (Date.now() >= parsed.expiresAt) {
        store.removeItem(SESSION_KEY);
        continue;
      }
      return parsed;
    } catch {
      store.removeItem(SESSION_KEY);
    }
  }
  return null;
}

function writeStoredSession(session: StoredSession, remember: boolean) {
  clearStoredSession();
  const target = remember ? localStorage : sessionStorage;
  target.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearStoredSession() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
}

type AttemptState = { count: number; lockedUntil: number };

function readAttempts(): AttemptState {
  try {
    const raw = sessionStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { count: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as AttemptState;
    return {
      count: typeof parsed.count === "number" ? parsed.count : 0,
      lockedUntil: typeof parsed.lockedUntil === "number" ? parsed.lockedUntil : 0,
    };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function recordFailedAttempt(): AttemptState {
  const prev = readAttempts();
  const count = prev.count + 1;
  const lockedUntil = count >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  const next: AttemptState = { count: lockedUntil ? 0 : count, lockedUntil };
  sessionStorage.setItem(LOCKOUT_KEY, JSON.stringify(next));
  return next;
}

function clearAttempts() {
  sessionStorage.removeItem(LOCKOUT_KEY);
}

/* ---------- Context ---------- */

type FacilitatorAuthContextValue = {
  user: FacilitatorUser | null;
  checking: boolean;
  login: (identifier: string, password: string, remember?: boolean) => Promise<LoginResult>;
  logout: () => Promise<void>;
};

const FacilitatorAuthContext = createContext<FacilitatorAuthContextValue | null>(null);

export function FacilitatorAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FacilitatorUser | null>(() =>
    AUTH_API ? null : (readStoredSession()?.user ?? null),
  );
  const [checking, setChecking] = useState<boolean>(Boolean(AUTH_API));

  useEffect(() => {
    if (AUTH_API) {
      let active = true;
      fetch(`${AUTH_API}/auth/session`, { credentials: "include" })
        .then(async (res) => {
          if (!active) return;
          if (res.ok) {
            const data = (await res.json()) as { user?: FacilitatorUser };
            setUser(data.user ?? null);
          } else {
            setUser(null);
          }
        })
        .catch(() => {
          if (active) setUser(null);
        })
        .finally(() => {
          if (active) setChecking(false);
        });
      return () => {
        active = false;
      };
    }

    const timer = window.setInterval(() => {
      if (!readStoredSession()) setUser(null);
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const login = useCallback(
    async (rawIdentifier: string, password: string, remember = false): Promise<LoginResult> => {
      const identifier = rawIdentifier.trim().toLowerCase();
      if (!identifier || !password) {
        return { ok: false, error: "Enter both your email or username and your password." };
      }

      const attempts = readAttempts();
      if (attempts.lockedUntil > Date.now()) {
        const seconds = Math.ceil((attempts.lockedUntil - Date.now()) / 1000);
        return {
          ok: false,
          error: `Too many unsuccessful attempts. Please wait ${seconds} seconds before trying again.`,
          lockedUntil: attempts.lockedUntil,
        };
      }

      if (AUTH_API) {
        try {
          const res = await fetch(`${AUTH_API}/auth/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identifier, password, remember }),
          });
          if (!res.ok) {
            const body = (await res.json().catch(() => null)) as { message?: string } | null;
            const next = recordFailedAttempt();
            return {
              ok: false,
              error: body?.message ?? "Invalid facilitator credentials. Check your email and password.",
              lockedUntil: next.lockedUntil || undefined,
            };
          }
          const data = (await res.json()) as { user: FacilitatorUser };
          clearAttempts();
          setUser(data.user);
          return { ok: true, user: data.user };
        } catch {
          return {
            ok: false,
            error: "Unable to reach the authentication service. Please try again shortly.",
          };
        }
      }

      await new Promise((resolve) => setTimeout(resolve, 400));

      const account = PREVIEW_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === identifier || acc.username.toLowerCase() === identifier,
      );

      if (!account) {
        const next = recordFailedAttempt();
        return {
          ok: false,
          error: "Invalid facilitator credentials. Only authorised faculty accounts can access this portal.",
          lockedUntil: next.lockedUntil || undefined,
        };
      }

      const candidateHash = await sha256Hex(`${HASH_SALT}${account.email.toLowerCase()}:${password}`);
      if (!constantTimeEqual(candidateHash, account.passwordHash)) {
        const next = recordFailedAttempt();
        return {
          ok: false,
          error: "Invalid facilitator credentials. Only authorised faculty accounts can access this portal.",
          lockedUntil: next.lockedUntil || undefined,
        };
      }

      clearAttempts();
      const authenticatedUser: FacilitatorUser = {
        id: account.id,
        username: account.username,
        email: account.email,
        name: account.name,
        role: account.role,
        institution: account.institution,
      };
      const now = Date.now();
      writeStoredSession(
        { user: authenticatedUser, issuedAt: now, expiresAt: now + SESSION_DURATION_MS },
        remember,
      );
      setUser(authenticatedUser);
      return { ok: true, user: authenticatedUser };
    },
    [],
  );

  const logout = useCallback(async () => {
    if (AUTH_API) {
      await fetch(`${AUTH_API}/auth/logout`, {
        method: "POST",
        credentials: "include",
      }).catch(() => undefined);
    }
    clearStoredSession();
    setUser(null);
  }, []);

  const value = useMemo<FacilitatorAuthContextValue>(
    () => ({ user, checking, login, logout }),
    [user, checking, login, logout],
  );

  return (
    <FacilitatorAuthContext.Provider value={value}>{children}</FacilitatorAuthContext.Provider>
  );
}

export function useFacilitatorAuth() {
  const ctx = useContext(FacilitatorAuthContext);
  if (!ctx) {
    throw new Error("useFacilitatorAuth must be used inside FacilitatorAuthProvider");
  }
  return ctx;
}
