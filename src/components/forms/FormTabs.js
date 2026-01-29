import { useMemo, useState } from 'react';
import FileForm from './FileForm';
import AttachmentForm from './AttachmentForm';
import PersonForm from './PersonForm';
import ActionForm from './ActionForm';

const FormTabs = ({
  selectedFile,
  statusOptions,
  fileTypes,
  onAddFile,
  onAddAttachment,
  onAddPerson,
  onAddAction
}) => {
  const [activeTab, setActiveTab] = useState('file');

  const tabConfig = useMemo(
    () => [
      {
        id: 'file',
        label: 'الملف',
        caption: 'إنشاء ملف جديد وتحديد حالته',
        badge: 'البيانات الأساسية',
        component: <FileForm fileTypes={fileTypes} statusOptions={statusOptions} onSubmit={onAddFile} />
      },
      {
        id: 'attachment',
        label: 'المرفقات',
        caption: selectedFile ? `مرتبط بـ ${selectedFile.fileId}` : 'اختر ملفاً لتفعيل الخيار',
        badge: 'بيانات المرفقات',
        component: (
          <AttachmentForm
            onSubmit={onAddAttachment}
            disabled={!selectedFile || selectedFile.status === 'مؤرشف'}
          />
        )
      },
      {
        id: 'person',
        label: 'الأشخاص',
        caption: 'ربط الأشخاص ومنع التكرار',
        badge: 'بيانات الأشخاص',
        component: <PersonForm onSubmit={onAddPerson} disabled={!selectedFile} />
      },
      {
        id: 'action',
        label: 'الإجراءات',
        caption: 'تسلسل الإجراءات الزمني',
        badge: 'متابعة الإجراءات',
        component: (
          <ActionForm
            onSubmit={onAddAction}
            disabled={!selectedFile || selectedFile.status === 'مؤرشف'}
          />
        )
      }
    ],
    [fileTypes, onAddAction, onAddAttachment, onAddFile, onAddPerson, selectedFile, statusOptions]
  );

  const activeConfig = tabConfig.find((tab) => tab.id === activeTab) ?? tabConfig[0];

  const guardMessages = [];
  if (activeTab !== 'file' && !selectedFile) {
    guardMessages.push('يجب اختيار ملف من قائمة النتائج لتفعيل هذا النموذج.');
  }
  if (selectedFile?.status === 'مؤرشف' && ['attachment', 'action'].includes(activeTab)) {
    guardMessages.push('الملف الحالي مؤرشف، ولا يسمح بإضافة مرفقات أو إجراءات إلا بصلاحية خاصة.');
  }

  return (
    <section className="panel forms-module">
      <div className="panel-header">
        <div>
          <p className="eyebrow">لوحة التسجيل</p>
          <h3>إدارة البيانات التفصيلية</h3>
        </div>
        {selectedFile ? (
          <span className="badge ghost">ملف نشط: {selectedFile.fileId}</span>
        ) : (
          <span className="badge ghost">لا يوجد ملف محدد</span>
        )}
      </div>

      <div className="tab-list">
        {tabConfig.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <div>
              <strong>{tab.label}</strong>
              <p>{tab.caption}</p>
            </div>
            <span className="mini-pill">{tab.badge}</span>
          </button>
        ))}
      </div>

      <div className="tab-panel">
        {guardMessages.map((message) => (
          <div key={message} className="tab-placeholder warning">
            {message}
          </div>
        ))}
        {activeConfig.component}
      </div>
    </section>
  );
};

export default FormTabs;
