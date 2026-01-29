import { STATUS_OPTIONS } from '../../data/referenceData';
import { formatDate } from '../../utils/dateUtils';

const FileDetails = ({ file, onStatusChange }) => {
  if (!file) {
    return (
      <section className="panel file-details">
        <div className="empty-state">
          <h3>اختر ملفاً للاطلاع على تفاصيله</h3>
          <p>حدد ملفاً من القائمة اليمنى أو أضف ملفاً جديداً</p>
        </div>
      </section>
    );
  }

  const isArchived = file.status === 'مؤرشف';

  return (
    <section className="panel file-details">
      <div className="panel-header">
        <div>
          <p className="eyebrow">تفاصيل الملف</p>
          <h2>{file.title}</h2>
          <p className="muted">رقم الملف: {file.fileId}</p>
        </div>
        <div className="status-control">
          <label>
            حالة الملف
            <select value={file.status} onChange={(e) => onStatusChange(e.target.value)}>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          {isArchived && <span className="badge critical">مؤرشف</span>}
        </div>
      </div>

      <div className="details-grid">
        <div>
          <p className="eyebrow">تاريخ الإنشاء</p>
          <p>{formatDate(file.createdAt)}</p>
        </div>
        <div>
          <p className="eyebrow">السنة الأرشيفية</p>
          <p>{file.archiveYear}</p>
        </div>
        <div>
          <p className="eyebrow">نوع الملف</p>
          <p>{file.fileType}</p>
        </div>
        <div>
          <p className="eyebrow">ملاحظات عامة</p>
          <p>{file.notes || '—'}</p>
        </div>
      </div>

      {isArchived && (
        <div className="alert info">
          <p>عند أرشفة الملف يتم تعطيل إضافة المرفقات أو الإجراءات إلا بصلاحيات خاصة.</p>
        </div>
      )}

      <div className="details-section">
        <header>
          <h3>المرفقات ({file.attachments.length})</h3>
          <span className="badge ghost">تفاصيل المرفقات</span>
        </header>
        <div className="chips-list">
          {file.attachments.map((attachment) => (
            <div key={attachment.attachmentId} className="chip">
              <div>
                <p className="eyebrow">{attachment.attachmentType}</p>
                <strong>{attachment.subject}</strong>
                <p className="muted">تاريخ المرفق: {formatDate(attachment.documentDate)}</p>
                {(attachment.incomingNumber || attachment.outgoingNumber) && (
                  <p className="muted">
                    {attachment.incomingNumber ? `رقم وارد: ${attachment.incomingNumber}` : ''}
                    {attachment.incomingNumber && attachment.outgoingNumber ? ' • ' : ''}
                    {attachment.outgoingNumber ? `رقم صادر: ${attachment.outgoingNumber}` : ''}
                  </p>
                )}
                <p className="muted">الجهة: {attachment.relatedParty || '—'}</p>
                {attachment.fileName && <p className="muted">الملف: {attachment.fileName}</p>}
              </div>
            </div>
          ))}
          {!file.attachments.length && <p className="muted">لا توجد مرفقات بعد.</p>}
        </div>
      </div>

      <div className="details-section">
        <header>
          <h3>الأشخاص المرتبطون ({file.persons.length})</h3>
          <span className="badge ghost">بيانات الأشخاص</span>
        </header>
        <div className="chips-list">
          {file.persons.map((person) => (
            <div key={person.nationalId} className="chip">
              <strong>
                {person.firstName} {person.fatherName} {person.grandFatherName} {person.lastName}
              </strong>
              <p className="muted">رقم الهوية: {person.nationalId}</p>
            </div>
          ))}
          {!file.persons.length && <p className="muted">لا يوجد أشخاص مرتبطون حتى الآن.</p>}
        </div>
      </div>

      <div className="details-section">
        <header>
          <h3>سجل الإجراءات ({file.actions.length})</h3>
          <span className="badge ghost">تسلسل الإجراءات</span>
        </header>
        <ol className="timeline">
          {file.actions.map((action, index) => (
            <li key={`${action.actionType}-${index}`}>
              <div>
                <p className="eyebrow">{action.actionType}</p>
                <strong>{action.takenBy}</strong>
                <p className="muted">
                  {formatDate(action.actionDate)} • {action.department || 'غير محدد'}
                </p>
                {action.notes && <p className="muted">{action.notes}</p>}
              </div>
            </li>
          ))}
          {!file.actions.length && <p className="muted">لم يتم تسجيل إجراءات.</p>}
        </ol>
      </div>
    </section>
  );
};

export default FileDetails;
