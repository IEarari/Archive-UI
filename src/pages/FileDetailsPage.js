import { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import FileDetails from '../components/files/FileDetails';
import { formatDate } from '../utils/dateUtils';

const FileDetailsPage = ({ files, onStatusChange, onNavigateHome, onSelectFile }) => {
  const { fileId } = useParams();
  const navigate = useNavigate();

  const file = useMemo(() => files.find((item) => item.fileId === fileId), [files, fileId]);

  useEffect(() => {
    if (file) {
      onSelectFile(file.fileId);
    }
  }, [file, onSelectFile]);

  if (!file) {
    return (
      <section className="details-page">
        <div className="panel empty-details">
          <h2>الملف غير موجود</h2>
          <p>تعذر العثور على الملف المطلوب أو ربما تم حذفه لاحقاً.</p>
          <button className="primary-btn" type="button" onClick={onNavigateHome}>
            العودة إلى لوحة التحكم
          </button>
        </div>
      </section>
    );
  }

  const infoChips = [
    { label: 'رقم الملف', value: file.fileId },
    { label: 'نوع الملف', value: file.fileType },
    { label: 'حالة الملف', value: file.status },
    { label: 'السنة الأرشيفية', value: file.archiveYear },
    { label: 'تاريخ الإنشاء', value: formatDate(file.createdAt) }
  ];

  return (
    <section className="details-page">
      <div className="details-page__header">
        <div>
          <p className="eyebrow">ملف رقم {file.fileId}</p>
          <h1>{file.title}</h1>
          <p className="muted">يمكنك استعراض جميع المرفقات والأشخاص والإجراءات في هذه الصفحة التفصيلية.</p>
        </div>
        <div className="details-page__actions">
          <button type="button" className="secondary-btn" onClick={() => navigate(-1)}>
            العودة للسابق
          </button>
          <Link className="primary-btn" to="/">
            لوحة التحكم الرئيسية
          </Link>
        </div>
      </div>

      <div className="info-chips">
        {infoChips.map((chip) => (
          <div key={chip.label} className="chip info">
            <p className="eyebrow">{chip.label}</p>
            <strong>{chip.value}</strong>
          </div>
        ))}
      </div>

      <div className="details-layout">
        <div className="panel">
          <h3>ملخص التنفيذ</h3>
          <p>
            {file.notes?.length
              ? file.notes
              : 'لا توجد ملاحظات مسجلة لهذا الملف حتى الآن، يمكنك إضافة ملاحظات من نموذج الملف في لوحة التحكم.'}
          </p>
          <div className="status-block">
            <label>
              حالة الملف
              <select value={file.status} onChange={(e) => onStatusChange(file.fileId, e.target.value)}>
                <option value="قيد العمل">قيد العمل</option>
                <option value="عالق">عالق</option>
                <option value="مؤرشف">مؤرشف</option>
              </select>
            </label>
            <small>يمكن تعديل حالة الملف مباشرة من هنا مع تطبيق نفس القيود.</small>
          </div>
        </div>
        <FileDetails file={file} onStatusChange={(status) => onStatusChange(file.fileId, status)} />
      </div>
    </section>
  );
};

export default FileDetailsPage;
