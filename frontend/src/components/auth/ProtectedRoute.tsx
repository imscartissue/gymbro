// frontend/src/components/auth/ProtectedRoute.tsx
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { checkSession } from "../../api";

export default function ProtectedRoute() {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    let mounted = true;
    const verify = async () => {
      try {
        const res = await checkSession();
        if (!mounted) return;
        setIsAuth(res.authenticated === true);
      } catch (err) {
        if (!mounted) return;
        setIsAuth(false);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    verify();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Checking session…</div>
      </div>
    );
  }

  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}
