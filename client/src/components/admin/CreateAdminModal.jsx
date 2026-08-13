import { useState } from 'react';
import { ShieldPlus } from 'lucide-react';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';

const initialForm = { name: '', email: '', password: '', city: '' };

export default function CreateAdminModal({ open, onClose, onSubmit, submitting }) {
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
      await onSubmit(form);
      setForm(initialForm);
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleClose = () => {
    setForm(initialForm);
    setFieldErrors({});
    setFormError('');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Create a new admin">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {formError && <ErrorState message={formError} compact />}

        <FormField label="Full name" error={fieldErrors.name}>
          <input name="name" value={form.name} onChange={handleChange} className="field-input" placeholder="Sara Adel" />
        </FormField>

        <FormField label="Email" error={fieldErrors.email}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="field-input"
            placeholder="admin@med.com"
          />
        </FormField>

        <FormField label="City" error={fieldErrors.city}>
          <input name="city" value={form.city} onChange={handleChange} className="field-input" placeholder="Cairo" />
        </FormField>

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

        <div className="flex gap-3 pt-1">
          <button type="button" onClick={handleClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn-primary flex-1">
            <ShieldPlus size={16} />
            {submitting ? 'Creating...' : 'Create admin'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
