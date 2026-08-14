import { useState } from 'react';
import { Send, MapPin } from 'lucide-react';
import clsx from 'clsx';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';
import { useAuth } from '../../context/AuthContext';

const initialForm = {
  medicineName: '',
  requestedQuantity: '',
  patientStatus: 'ROUTINE',
};

export default function RequestForm({ onSubmit, submitting }) {
  const { user } = useAuth();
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
    if (form.medicineName.trim().length < 2) errs.medicineName = 'Medicine name is required';
    if (!form.requestedQuantity || Number(form.requestedQuantity) <= 0)
      errs.requestedQuantity = 'Quantity must be greater than 0';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    try {
      const payload = {
        medicineName: form.medicineName,
        requestedQuantity: Number(form.requestedQuantity),
        patientStatus: form.patientStatus,
        hospitalCity: user.city,
      };
      await onSubmit(payload);
      setForm(initialForm);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {formError && <ErrorState message={formError} compact />}

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Medicine name" error={fieldErrors.medicineName}>
          <input
            name="medicineName"
            value={form.medicineName}
            onChange={handleChange}
            className="field-input"
            placeholder="Clexane"
          />
        </FormField>

        <FormField label="Quantity needed" error={fieldErrors.requestedQuantity}>
          <input
            type="number"
            min="1"
            name="requestedQuantity"
            value={form.requestedQuantity}
            onChange={handleChange}
            className="field-input"
            placeholder="30"
          />
        </FormField>
      </div>

      <div>
        <span className="field-label">Requesting for</span>
        <div className="field-input flex items-center gap-2 bg-black/[0.02] text-muted cursor-not-allowed">
          <MapPin size={15} className="text-primary shrink-0" />
          {user.city}
        </div>
        <p className="field-hint">Taken from your hospital account — contact an admin to change it.</p>
      </div>

      <div>
        <span className="field-label">Patient status</span>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'EMERGENCY', label: 'Emergency', hint: 'Needs priority allocation' },
            { value: 'ROUTINE', label: 'Routine', hint: 'Standard turnaround' },
          ].map(({ value, label, hint }) => (
            <button
              type="button"
              key={value}
              onClick={() => setForm((f) => ({ ...f, patientStatus: value }))}
              className={clsx(
                'text-left rounded-lg border px-3.5 py-3 transition-colors',
                form.patientStatus === value
                  ? value === 'EMERGENCY'
                    ? 'border-danger bg-danger-light'
                    : 'border-primary bg-primary-50'
                  : 'border-line bg-white hover:border-primary/40'
              )}
            >
              <p
                className={clsx(
                  'text-sm font-semibold',
                  form.patientStatus === value && value === 'EMERGENCY' ? 'text-danger' : 'text-ink'
                )}
              >
                {label}
              </p>
              <p className="text-xs text-muted mt-0.5">{hint}</p>
            </button>
          ))}
        </div>
      </div>

      <button type="submit" disabled={submitting} className="btn-primary">
        <Send size={16} />
        {submitting ? 'Sending request...' : 'Submit request'}
      </button>
    </form>
  );
}