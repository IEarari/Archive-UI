import { useState } from 'react';
import { ATTACHMENT_TYPES, PARTY_OPTIONS } from '../../data/referenceData';
import { todayISO } from '../../utils/dateUtils';

const getDefaultState = () => ({
  attachmentId: '',
  attachmentType: '',
  subject: '',
  documentDate: todayISO(),
  incomingNumber: '',
  outgoingNumber: '',
  relatedParty: '',
  notes: '',
  fileName: ''
});

const AttachmentForm = ({ onSubmit, disabled }) => {
  const [formState, setFormState] = useState(getDefaultState);
  const [error, setError] = useState('');

  const update = (field, value) =>
    setFormState((prev) => {
      if (field === 'attachmentType') {
        return {
          ...prev,
          attachmentType: value,
          incomingNumber: value === 'وارد' ? prev.incomingNumber : '',
          outgoingNumber: value === 'صادر' ? prev.outgoingNumber : ''
        };
      }
      return { ...prev, [field]: value };
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled) {
      setError('لا يمكن إضافة مرفقات على ملف مؤرشف');
      return;
    }
    if (!formState.attachmentId.trim() || !formState.subject.trim() || !formState.attachmentType) {
      setError('جميع الحقول الإلزامية يجب تعبئتها');
      return;
    }
    if (!formState.relatedParty) {
      setError('الرجاء اختيار الجهة المرسلة / المستقبلة');
      return;
    }
    const result = onSubmit({ ...formState, registeredAt: todayISO() });
    if (result?.success) {
      setFormState(getDefaultState());
      setError('');
    } else if (result?.message) {
      setError(result.message);
    }
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="panel-header">
        <div>
          <p className="eyebrow">إدارة المرفقات</p>
          <h3>إضافة مرفق</h3>
        </div>
        <span className="badge ghost">ضوابط المرفقات</span>
      </div>
      <div className="form-grid">
        <label>
          رقم المرفق*
          <input value={formState.attachmentId} onChange={(e) => update('attachmentId', e.target.value)} required />
        </label>
        <label>
          نوع المرفق*
          <select value={formState.attachmentType} onChange={(e) => update('attachmentType', e.target.value)} required>
            <option value="">اختر النوع</option>
            {ATTACHMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label>
          تاريخ المرفق*
          <input type="date" value={formState.documentDate} onChange={(e) => update('documentDate', e.target.value)} required />
        </label>
        {formState.attachmentType === 'وارد' && (
          <label>
            رقم وارد
            <input value={formState.incomingNumber} onChange={(e) => update('incomingNumber', e.target.value)} placeholder="مثال: IN-2026-01" />
          </label>
        )}
        {formState.attachmentType === 'صادر' && (
          <label>
            رقم صادر
            <input value={formState.outgoingNumber} onChange={(e) => update('outgoingNumber', e.target.value)} placeholder="مثال: OUT-2026-15" />
          </label>
        )}
        <label>
          الجهة ذات العلاقة
          <select value={formState.relatedParty} onChange={(e) => update('relatedParty', e.target.value)} required>
            <option value="">اختر الجهة</option>
            {PARTY_OPTIONS.map((party) => (
              <option key={party} value={party}>
                {party}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        موضوع المرفق*
        <input value={formState.subject} onChange={(e) => update('subject', e.target.value)} required />
      </label>
      <label>
        ملف المرفق
        <input
          type="file"
          onChange={(e) => update('fileName', e.target.files?.[0]?.name || '')}
          accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
        />
        {formState.fileName && <small>تم اختيار: {formState.fileName}</small>}
      </label>
      <label>
        ملاحظات
        <textarea value={formState.notes} rows={2} onChange={(e) => update('notes', e.target.value)} />
      </label>
      <div className="form-footer">
        <div className="system-hint">
          <p>تاريخ الإدخال يتم توليده تلقائياً عند الحفظ</p>
        </div>
        <button type="submit" className="primary-btn" disabled={disabled}>
          إضافة المرفق
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default AttachmentForm;
