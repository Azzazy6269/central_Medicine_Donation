import { useState } from 'react';
import { LogIn } from 'lucide-react';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';

const initialForm = { email: '', password: '' };

export default function LoginForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setFieldErrors((f) => ({ ...f, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = 'Email is required';
    if (!form.password) errs.password = 'Password is required';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    try {
      await onSubmit(form);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {formError && <ErrorState message={formError} compact />}

      <FormField label="Email" error={fieldErrors.email}>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="field-input"
          placeholder="you@hospital.com"
          autoComplete="email"
        />
      </FormField>

      <FormField label="Password" error={fieldErrors.password}>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="field-input"
          placeholder="••••••••"
          autoComplete="current-password"
        />
      </FormField>

      <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
        <LogIn size={16} />
        {submitting ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
