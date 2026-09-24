import { useState, useEffect } from 'react';

export const useAdminAuth = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const stored = localStorage.getItem('is_admin_logged_in');
      setIsAdmin(stored === 'true');
    };

    checkAuth();
    window.addEventListener('admin_auth_changed', checkAuth);
    return () => window.removeEventListener('admin_auth_changed', checkAuth);
  }, []);

  const login = (username, password) => {
    if (username === 'admisyarif' && password === 'admisyarifunila') {
      localStorage.setItem('is_admin_logged_in', 'true');
      setIsAdmin(true);
      setShowLoginModal(false);
      window.dispatchEvent(new Event('admin_auth_changed'));
      return { success: true };
    }
    return { success: false, message: 'Username atau password yang Anda masukkan salah!' };
  };

  const logout = () => {
    localStorage.removeItem('is_admin_logged_in');
    setIsAdmin(false);
    window.dispatchEvent(new Event('admin_auth_changed'));
  };

  return {
    isAdmin,
    login,
    logout,
    showLoginModal,
    setShowLoginModal
  };
};

export default useAdminAuth;
