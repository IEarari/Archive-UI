import { useState } from 'react';

const defaultState = {
  firstName: '',
  fatherName: '',
  grandFatherName: '',
  lastName: '',
  nationalId: ''
};

const PersonForm = ({ onSubmit, disabled }) => {
  const [formState, setFormState] = useState(defaultState);
  const [error, setError] = useState('');

  const update = (field, value) => setFormState((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) {
      setError('يجب اختيار ملف قبل ربط الأشخاص');
      return;
    }
    if (Object.values(formState).some((value) => !value.trim())) {
      setError('جميع حقول الشخص إلزامية متضمنة رقم الهوية');
      return;
    }
    const result = onSubmit(formState);
    if (result?.success) {
      setFormState(defaultState);
      setError('');
    } else if (result?.message) {
      setError(result.message);
    }
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">ربط الأشخاص</p>
          <h3>إضافة شخص</h3>
        </div>
        <span className="badge ghost">ضوابط الهوية والربط</span>
      </div>
      <div className="form-grid">
        <label>
          الاسم الأول*
          <input value={formState.firstName} onChange={(e) => update('firstName', e.target.value)} required />
        </label>
        <label>
          اسم الأب*
          <input value={formState.fatherName} onChange={(e) => update('fatherName', e.target.value)} required />
        </label>
        <label>
          اسم الجد*
          <input value={formState.grandFatherName} onChange={(e) => update('grandFatherName', e.target.value)} required />
        </label>
        <label>
          اسم العائلة*
          <input value={formState.lastName} onChange={(e) => update('lastName', e.target.value)} required />
        </label>
        <label>
          رقم الهوية*
          <input value={formState.nationalId} onChange={(e) => update('nationalId', e.target.value)} maxLength={10} required />
        </label>
      </div>
      <div className="form-footer">
        <div className="system-hint">
          <p>يمنع تكرار رقم الهوية داخل الملف ويجب التحقق فورياً</p>
        </div>
        <button type="submit" className="secondary-btn" disabled={disabled}>
          إضافة الشخص
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default PersonForm;
