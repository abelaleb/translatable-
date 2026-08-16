import React, {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import api, { authEvents } from '@/lib/api';
import type { User, UserRole } from '@/lib/types';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isManager: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  refreshUser: () => Promise<void>;
  hasRole: (roles: UserRole | UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const useUnauthenticatedHandler = (
  setUser: React.Dispatch<React.SetStateAction<User | null>>,
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>
) =>
  useCallback(() => {
    setUser(null);
    setIsLoading(false);
  }, [setUser, setIsLoading]);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const setUnauthenticated = useUnauthenticatedHandler(setUser, setIsLoading);

  const loadCurrentUser = useCallback(
    async (options?: { silent?: boolean }) => {
      const silent = options?.silent ?? false;
      if (!silent) {
        setIsLoading(true);
      }
      try {
        const currentUser = await api.auth.getMe();
        setUser(currentUser);
        return currentUser;
      } catch (error) {
        setUnauthenticated();
        throw error;
      } finally {
        if (!silent) {
          setIsLoading(false);
        }
      }
    },
    [setUnauthenticated]
  );

  const checkAuth = useCallback(async () => {
    try {
      await loadCurrentUser();
    } catch {
      // Errors are handled inside loadCurrentUser
    }
  }, [loadCurrentUser]);

  const refreshUser = useCallback(async () => {
    try {
      await loadCurrentUser({ silent: true });
    } catch (error) {
      console.error('Failed to refresh user profile:', error);
    }
  }, [loadCurrentUser]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const unsubscribe = authEvents.onForcedLogout(setUnauthenticated);
    return unsubscribe;
  }, [setUnauthenticated]);

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await api.auth.login(email, password);
        setUser(response.user);
      } catch (error) {
        setUnauthenticated();
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [setUnauthenticated]
  );

  const logout = useCallback(async () => {
    try {
      await api.auth.logout();
    } finally {
      setUnauthenticated();
    }
  }, [setUnauthenticated]);

  const hasRole = useCallback(
    (roles: UserRole | UserRole[]) => {
      if (!user) return false;
      const allowedRoles = Array.isArray(roles) ? roles : [roles];
      return allowedRoles.includes(user.base_role);
    },
    [user]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.base_role === 'ADMIN',
      isManager: user?.base_role === 'MANAGER',
      login,
      logout,
      checkAuth,
      refreshUser,
      hasRole,
    }),
    [user, isLoading, login, logout, checkAuth, refreshUser, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/* eslint-disable react-refresh/only-export-components */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export type { UserRole } from '@/lib/types';
