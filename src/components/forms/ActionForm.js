import { useState } from 'react';
import { ACTION_TYPES } from '../../data/referenceData';
import { todayISO } from '../../utils/dateUtils';

const defaultState = {
  actionType: '',
  actionDate: todayISO(),
  takenBy: '',
  department: '',
  notes: ''
};

const ActionForm = ({ onSubmit, disabled }) => {
  const [formState, setFormState] = useState(defaultState);
  const [error, setError] = useState('');

  const update = (field, value) => setFormState((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) {
      setError('لا يمكن تسجيل إجراءات لملف مؤرشف دون صلاحية خاصة');
      return;
    }
    if (!formState.actionType || !formState.takenBy.trim()) {
      setError('نوع الإجراء واسم متخذ الإجراء إلزاميان');
      return;
    }
    const result = onSubmit(formState);
    if (result?.success) {
      setFormState({ ...defaultState, actionDate: todayISO() });
      setError('');
    } else if (result?.message) {
      setError(result.message);
    }
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">إدارة الإجراءات</p>
          <h3>تسجيل إجراء</h3>
        </div>
        <span className="badge ghost">سجل الإجراءات</span>
      </div>
      <div className="form-grid">
        <label>
          نوع الإجراء*
          <select value={formState.actionType} onChange={(e) => update('actionType', e.target.value)} required>
            <option value="">اختر النوع</option>
            {ACTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          تاريخ الإجراء*
          <input type="date" value={formState.actionDate} onChange={(e) => update('actionDate', e.target.value)} required />
        </label>
        <label>
          متخذ الإجراء*
          <input value={formState.takenBy} onChange={(e) => update('takenBy', e.target.value)} required />
        </label>
        <label>
          القسم أو الجهة
          <input value={formState.department} onChange={(e) => update('department', e.target.value)} />
        </label>
      </div>
      <label>
        ملاحظات الإجراء
        <textarea value={formState.notes} rows={2} onChange={(e) => update('notes', e.target.value)} />
      </label>
      <div className="form-footer">
        <div className="system-hint">
          <p>تعرض الإجراءات بترتيب زمني ابتداءً من الأحدث</p>
        </div>
        <button type="submit" className="secondary-btn" disabled={disabled}>
          تسجيل الإجراء
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default ActionForm;
