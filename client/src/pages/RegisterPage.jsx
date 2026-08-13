import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../components/common/AuthLayout';
import RegisterForm from '../components/auth/RegisterForm';
import { useAuth, roleHomePath } from '../context/AuthContext';

export default function RegisterPage() {
  const { register, isAuthenticated, user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to={roleHomePath(user.role)} replace />;
  }

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      const newUser = await register(payload);
      toast.success(`Account created for ${newUser.name}. Please sign in.`);
      navigate('/login', { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register as a donor to give medicine, or as a hospital to request it."
      footer={
        <span className="text-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Sign in
          </Link>
        </span>
      }
    >
      <RegisterForm onSubmit={handleSubmit} submitting={submitting} />
    </AuthLayout>
  );
}
