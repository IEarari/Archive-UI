const PageHeader = () => {
  return (
    <header className="page-header">
      <div>
        <p className="eyebrow">نظام رقمي</p>
        <h1>نظام أرشفة الملفات الرسمية</h1>
        <p className="subtitle">
          واجهة أمامية لإدارة الملفات الرسمية والمرفقات والأشخاص والإجراءات بكافة الصلاحيات المعتمدة.
        </p>
      </div>
      <div className="header-meta">
        <span>الإصدار 0.1</span>
        <span>آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</span>
      </div>
    </header>
  );
};

export default PageHeader;
