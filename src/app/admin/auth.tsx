
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminLayout from './layout';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email?: string, password?: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const correctEmail = 'valmiki.kashmira@gmail.com';
const correctPassword = '@valmikI123';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // This effect runs once on mount to check session storage.
  useEffect(() => {
    try {
      const storedAuth = sessionStorage.getItem('isAdminAuthenticated');
      if (storedAuth === 'true') {
        setIsAuthenticated(true);
      }
    } catch (error) {
      // sessionStorage is not available on server, ignore
    } finally {
        setIsLoading(false);
    }
  }, []);

  const login = async (email?: string, password?: string): Promise<boolean> => {
    if (email === correctEmail && password === correctPassword) {
      try {
        sessionStorage.setItem('isAdminAuthenticated', 'true');
      } catch (e) {
        // ignore for SSR
      }
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    try {
      sessionStorage.removeItem('isAdminAuthenticated');
    } catch(e) {
        // ignore for SSR
    }
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// This component handles the protective logic for admin routes.
export function AuthLayout({ children }: { children: ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const isLoginPage = pathname === '/admin/login';

    useEffect(() => {
        if (!isLoading && !isAuthenticated && !isLoginPage) {
            router.push('/admin/login');
        }
        if (!isLoading && isAuthenticated && isLoginPage) {
            router.push('/admin');
        }
    }, [isAuthenticated, isLoading, router, pathname, isLoginPage]);

    if (isLoading) {
        return (
          <div className="flex h-screen items-center justify-center">
            <p>Loading...</p>
          </div>
        );
    }

    if (isLoginPage) {
        return <>{children}</>;
    }

    if (!isAuthenticated) {
        return null; // or a loading spinner
    }

    return <AdminLayout>{children}</AdminLayout>;
}
