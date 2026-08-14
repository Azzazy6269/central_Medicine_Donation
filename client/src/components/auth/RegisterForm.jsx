import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import clsx from 'clsx';
import { HeartHandshake, Building2 } from 'lucide-react';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';

const initialForm = {
  role: 'DONOR',
  name: '',
  email: '',
  password: '',
  city: '',
  nationalId: '',
};

const ROLES = [
  { value: 'DONOR', label: 'Donor', icon: HeartHandshake, hint: 'I want to donate surplus medicine' },
  { value: 'HOSPITAL', label: 'Hospital', icon: Building2, hint: 'I want to request medicine' },
];

export default function RegisterForm({ onSubmit, submitting }) {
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
    if (form.name.trim().length < 3) errs.name = 'Name must be at least 3 characters';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    if (form.city.trim().length < 2) errs.city = 'City is required';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    try {
      const payload = { ...form };
      if (payload.role !== 'DONOR' || !payload.nationalId.trim()) delete payload.nationalId;
      await onSubmit(payload);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {formError && <ErrorState message={formError} compact />}

      <div>
        <span className="field-label">I am registering as</span>
        <div className="grid grid-cols-2 gap-3">
          {ROLES.map(({ value, label, icon: Icon, hint }) => (
            <button
              type="button"
              key={value}
              onClick={() => setForm((f) => ({ ...f, role: value }))}
              className={clsx(
                'text-left rounded-lg border px-3.5 py-3 transition-colors',
                form.role === value
                  ? 'border-primary bg-primary-50'
                  : 'border-line bg-white hover:border-primary/40'
              )}
            >
              <Icon size={17} className={form.role === value ? 'text-primary' : 'text-muted'} />
              <p className="text-sm font-semibold text-ink mt-1.5">{label}</p>
              <p className="text-xs text-muted mt-0.5">{hint}</p>
            </button>
          ))}
        </div>
      </div>

      <FormField label="Full name" error={fieldErrors.name}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="field-input"
          placeholder={form.role === 'HOSPITAL' ? 'Cairo General Hospital' : 'Mohammed Ahmed'}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Email" error={fieldErrors.email}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="field-input"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </FormField>

        <FormField label="City" error={fieldErrors.city}>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            className="field-input"
            placeholder="Cairo"
          />
        </FormField>
      </div>

      <FormField label="Password" error={fieldErrors.password} hint="At least 8 characters">
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="field-input"
          placeholder="••••••••"
          autoComplete="new-password"
        />
      </FormField>

      {form.role === 'DONOR' && (
        <FormField label="National ID">
          <input
            name="nationalId"
            value={form.nationalId}
            onChange={handleChange}
            className="field-input"
            placeholder="29901234567890"
          />
        </FormField>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
        <UserPlus size={16} />
        {submitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}