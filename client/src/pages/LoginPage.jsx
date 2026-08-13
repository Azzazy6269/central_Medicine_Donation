import { useState } from 'react';
import { Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../components/common/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import { useAuth, roleHomePath } from '../context/AuthContext';

export default function LoginPage() {
  const { login, isAuthenticated, user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname || roleHomePath(user.role)} replace />;
  }

  const handleSubmit = async (credentials) => {
    setSubmitting(true);
    try {
      const loggedInUser = await login(credentials);
      toast.success(`Welcome back, ${loggedInUser.name.split(' ')[0]}`);
      navigate(location.state?.from?.pathname || roleHomePath(loggedInUser.role), { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Access your donations, requests, or the admin console."
      footer={
        <span className="text-muted">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary font-semibold hover:underline">
            Create one
          </Link>
        </span>
      }
    >
      <LoginForm onSubmit={handleSubmit} submitting={submitting} />
    </AuthLayout>
  );
}
