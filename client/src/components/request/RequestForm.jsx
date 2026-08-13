import { useState } from 'react';
import { Send } from 'lucide-react';
import clsx from 'clsx';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';

const initialForm = {
  medicineName: '',
  requestedQuantity: '',
  patientStatus: 'ROUTINE',
  hospitalCity: '',
};

export default function RequestForm({ onSubmit, submitting }) {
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
    if(form.hospitalCity.trim().length < 2) errs.hospitalCity = 'Hospital city must be at least 2 characters';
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
        hospitalCity: form.hospitalCity,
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

      <FormField label="Hospital city" error={fieldErrors.hospitalCity}>
        <input
          name="hospitalCity"
          value={form.hospitalCity}
          onChange={handleChange}
          className="field-input"
          placeholder="Tanta"
        />
      </FormField>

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
