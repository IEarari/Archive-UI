import { useState } from 'react';

const defaultState = {
  fileId: '',
  title: '',
  fileType: '',
  status: 'قيد العمل',
  notes: ''
};

const FileForm = ({ fileTypes, statusOptions, onSubmit }) => {
  const [formState, setFormState] = useState(defaultState);
  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formState.fileId.trim() || !formState.title.trim() || !formState.fileType) {
      setError('الرجاء تعبئة الحقول الإلزامية للملف');
      return;
    }
    const result = await onSubmit(formState);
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
          <p className="eyebrow">إدارة الملفات</p>
          <h3>إضافة ملف جديد</h3>
        </div>
        <span className="badge ghost">متطلبات الحقول الأساسية</span>
      </div>

      <div className="form-grid">
        <label>
          رقم الملف*
          <input
            type="text"
            value={formState.fileId}
            onChange={(e) => updateField('fileId', e.target.value)}
            placeholder="مثال: A-2026-010"
            required
          />
        </label>
        <label>
          موضوع الملف*
          <input
            type="text"
            value={formState.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="وصف مختصر للملف"
            required
          />
        </label>
        <label>
          نوع الملف*
          <select value={formState.fileType} onChange={(e) => updateField('fileType', e.target.value)} required>
            <option value="">اختر نوع الملف</option>
            {fileTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          حالة الملف*
          <select value={formState.status} onChange={(e) => updateField('status', e.target.value)}>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        ملاحظات عامة
        <textarea
          value={formState.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          rows={3}
          placeholder="أي تفاصيل إضافية لفريق الأرشيف"
        />
      </label>

      <div className="form-footer">
        <div className="system-hint">
          <p>تاريخ الإنشاء والسنة الأرشيفية تُولّد تلقائياً فور الحفظ</p>
        </div>
        <button type="submit" className="primary-btn">
          حفظ الملف
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default FileForm;
