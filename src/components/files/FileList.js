const statusClassMap = {
  'قيد العمل': 'pill in-progress',
  'عالق': 'pill blocked',
  'مؤرشف': 'pill archived'
};

const FileList = ({ files, onViewDetails, onSelect }) => {
  if (!files.length) {
    return (
      <section className="panel">
        <div className="empty-state">
          <h3>لا توجد ملفات مطابقة</h3>
          <p>حاول تعديل معايير البحث أو إضافة ملف جديد</p>
        </div>
      </section>
    );
  }

  return (
    <section className="panel file-list">
      <div className="panel-header">
        <div>
          <p className="eyebrow">الملفات المتاحة</p>
          <h3>نتائج البحث ({files.length})</h3>
        </div>
      </div>
      <div className="cards-grid">
        {files.map((file) => (
          <article
            key={file.fileId}
            className="file-card"
            onClick={() => {
              onSelect?.(file.fileId);
              onViewDetails(file.fileId);
            }}
          >
            <div className="file-card-header">
              <div>
                <p className="eyebrow">{file.archiveYear}</p>
                <h4>{file.title}</h4>
                <p className="muted">{file.fileId}</p>
              </div>
              <span className={statusClassMap[file.status]}>{file.status}</span>
            </div>
            <dl className="file-meta">
              <div>
                <dt>نوع الملف</dt>
                <dd>{file.fileType}</dd>
              </div>
              <div>
                <dt>المرفقات</dt>
                <dd>{file.attachments.length}</dd>
              </div>
              <div>
                <dt>الأشخاص</dt>
                <dd>{file.persons.length}</dd>
              </div>
              <div>
                <dt>الإجراءات</dt>
                <dd>{file.actions.length}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FileList;
