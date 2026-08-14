import { useState } from 'react';
import { PackagePlus } from 'lucide-react';
import FormField from '../common/FormField';
import ErrorState from '../common/ErrorState';
import { useAuth } from '../../context/AuthContext';

const buildInitialForm = (city) => ({
  medicineName: '',
  dosage: '',
  quantity: '',
  expirationDate: '',
  isOpened: false,
  storageConditionOk: true,
  storageRequirement: 'ROOM_TEMP',
  centerCity: city || '',
});

export default function DonationForm({ onSubmit, submitting }) {
  const { user } = useAuth();
  const [form, setForm] = useState(() => buildInitialForm(user?.city));
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    setFieldErrors((f) => ({ ...f, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (form.medicineName.trim().length < 2) errs.medicineName = 'Medicine name is required';
    if (!form.dosage.trim()) errs.dosage = 'Dosage is required';
    if (!form.quantity || Number(form.quantity) <= 0) errs.quantity = 'Quantity must be greater than 0';
    if (!form.expirationDate) errs.expirationDate = 'Expiration date is required';
    if (form.centerCity.trim().length < 2) errs.centerCity = 'Center city is required';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;
    try {
      const payload = {
        ...form,
        quantity: Number(form.quantity),
        expirationDate: new Date(form.expirationDate).toISOString(),
      };
      await onSubmit(payload);
      setForm(buildInitialForm(user?.city));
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
            placeholder="Panadol Extra"
          />
        </FormField>

        <FormField label="Dosage" error={fieldErrors.dosage}>
          <input
            name="dosage"
            value={form.dosage}
            onChange={handleChange}
            className="field-input"
            placeholder="500mg"
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Quantity" error={fieldErrors.quantity}>
          <input
            type="number"
            min="1"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            className="field-input"
            placeholder="10"
          />
        </FormField>

        <FormField label="Expiration date" error={fieldErrors.expirationDate}>
          <input
            type="date"
            name="expirationDate"
            value={form.expirationDate}
            onChange={handleChange}
            className="field-input"
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField label="Storage requirement">
          <select
            name="storageRequirement"
            value={form.storageRequirement}
            onChange={handleChange}
            className="field-input"
          >
            <option value="ROOM_TEMP">Room temperature</option>
            <option value="REFRIGERATED">Refrigerated</option>
          </select>
        </FormField>

        <FormField
          label="Drop-off center city"
          error={fieldErrors.centerCity}
          hint="Defaults to your registered city — change it if you're dropping off elsewhere"
        >
          <input
            name="centerCity"
            value={form.centerCity}
            onChange={handleChange}
            className="field-input"
            placeholder="Cairo"
          />
        </FormField>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="isOpened"
            checked={form.isOpened}
            onChange={handleChange}
            className="rounded border-line accent-primary"
          />
          Packaging has been opened
        </label>

        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="storageConditionOk"
            checked={form.storageConditionOk}
            onChange={handleChange}
            className="rounded border-line accent-primary"
          />
          Storage conditions were appropriate
        </label>
      </div>

      <p className="field-hint">
        Donations are accepted automatically if they expire in 6+ months, were never opened, and were
        stored correctly — otherwise they're rejected with a reason.
      </p>

      <button type="submit" disabled={submitting} className="btn-primary">
        <PackagePlus size={16} />
        {submitting ? 'Submitting...' : 'Submit donation'}
      </button>
    </form>
  );
}