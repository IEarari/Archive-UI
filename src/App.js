import { useMemo, useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';

import PageHeader from './components/PageHeader';
import StatsSummary from './components/StatsSummary';
import SearchPanel from './components/SearchPanel';
import FileList from './components/files/FileList';
import FormTabs from './components/forms/FormTabs';
import FileDetailsPage from './pages/FileDetailsPage';
import { mockFiles } from './data/mockFiles';
import { FILE_TYPES, STATUS_OPTIONS } from './data/referenceData';
import { generateArchiveYear, todayISO } from './utils/dateUtils';

const defaultFilters = {
  archiveYear: 'الكل',
  status: 'الكل',
  fileId: '',
  title: '',
  attachmentType: 'الكل',
  documentDate: '',
  personName: '',
  nationalId: '',
  party: 'الكل',
  referenceNumber: ''
};

function App() {
  const [files, setFiles] = useState(mockFiles);
  const [selectedFileId, setSelectedFileId] = useState(mockFiles[0]?.fileId ?? null);
  const [filters, setFilters] = useState(defaultFilters);
  const [activeModule, setActiveModule] = useState('search');
  const [searchExecuted, setSearchExecuted] = useState(false);
  const navigate = useNavigate();

  const selectedFile = files.find((file) => file.fileId === selectedFileId) ?? null;

  const years = useMemo(
    () => Array.from(new Set(files.map((file) => file.archiveYear))).sort((a, b) => b - a),
    [files]
  );

  const stats = useMemo(() => {
    const totals = { total: files.length, inProgress: 0, blocked: 0, archived: 0 };
    files.forEach((file) => {
      if (file.status === 'قيد العمل') totals.inProgress += 1;
      if (file.status === 'عالق') totals.blocked += 1;
      if (file.status === 'مؤرشف') totals.archived += 1;
    });
    return totals;
  }, [files]);

  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      if (filters.archiveYear !== 'الكل' && String(file.archiveYear) !== filters.archiveYear) return false;
      if (filters.status !== 'الكل' && file.status !== filters.status) return false;
      if (filters.fileId && !file.fileId.toLowerCase().includes(filters.fileId.toLowerCase())) return false;
      if (filters.title && !file.title.includes(filters.title.trim())) return false;

      if (filters.attachmentType !== 'الكل') {
        const hasType = file.attachments.some((att) => att.attachmentType === filters.attachmentType);
        if (!hasType) return false;
      }

      if (filters.documentDate) {
        const hasDate = file.attachments.some((att) => att.documentDate === filters.documentDate);
        if (!hasDate) return false;
      }

      if (filters.personName) {
        const query = filters.personName.trim();
        const matchesPerson = file.persons.some((person) =>
          `${person.firstName} ${person.fatherName} ${person.grandFatherName} ${person.lastName}`.includes(query)
        );
        if (!matchesPerson) return false;
      }

      if (filters.nationalId) {
        const hasNationalId = file.persons.some((person) => person.nationalId.includes(filters.nationalId));
        if (!hasNationalId) return false;
      }

      if (filters.party !== 'الكل') {
        const hasParty = file.attachments.some((attachment) => attachment.relatedParty === filters.party);
        if (!hasParty) return false;
      }

      if (filters.referenceNumber) {
        const normalized = filters.referenceNumber.trim();
        const hasReference = file.attachments.some((attachment) =>
          [attachment.incomingNumber, attachment.outgoingNumber].some((value) => value && value.includes(normalized))
        );
        if (!hasReference) return false;
      }

      return true;
    });
  }, [files, filters]);

  const refreshSelection = (newFiles) => {
    if (!selectedFileId && newFiles.length) {
      setSelectedFileId(newFiles[0].fileId);
    }
  };

  const handleAddFile = async (formData) => {
    const exists = files.some((file) => file.fileId.toLowerCase() === formData.fileId.toLowerCase());
    if (exists) {
      return { success: false, message: 'رقم الملف مستخدم مسبقاً' };
    }

    const createdAt = todayISO();
    const newFile = {
      ...formData,
      createdAt,
      archiveYear: generateArchiveYear(createdAt),
      attachments: [],
      persons: [],
      actions: []
    };

    setFiles((prev) => {
      const updated = [...prev, newFile];
      refreshSelection(updated);
      return updated;
    });
    setSelectedFileId(formData.fileId);
    return { success: true };
  };

  const replaceFile = (fileId, updatedFile) => {
    setFiles((prev) => prev.map((file) => (file.fileId === fileId ? updatedFile : file)));
  };

  const updateFileStatus = (fileId, status) => {
    setFiles((prev) => prev.map((file) => (file.fileId === fileId ? { ...file, status } : file)));
  };

  const handleAddAttachment = (attachmentData) => {
    if (!selectedFile) return { success: false, message: 'اختر ملفاً أولاً' };
    if (selectedFile.status === 'مؤرشف') return { success: false, message: 'الملف مؤرشف ولا يقبل المرفقات' };
    const exists = selectedFile.attachments.some((att) => att.attachmentId === attachmentData.attachmentId);
    if (exists) return { success: false, message: 'رقم المرفق مستخدم داخل هذا الملف' };

    const updated = { ...selectedFile, attachments: [...selectedFile.attachments, attachmentData] };
    replaceFile(selectedFile.fileId, updated);
    return { success: true };
  };

  const handleAddPerson = (personData) => {
    if (!selectedFile) return { success: false, message: 'اختر ملفاً أولاً' };
    const exists = selectedFile.persons.some((person) => person.nationalId === personData.nationalId);
    if (exists) return { success: false, message: 'رقم الهوية موجود مسبقاً في هذا الملف' };

    const updated = { ...selectedFile, persons: [...selectedFile.persons, personData] };
    replaceFile(selectedFile.fileId, updated);
    return { success: true };
  };

  const handleAddAction = (actionData) => {
    if (!selectedFile) return { success: false, message: 'اختر ملفاً أولاً' };
    if (selectedFile.status === 'مؤرشف') return { success: false, message: 'الملف مؤرشف ولا يقبل الإجراءات' };

    const updatedActions = [...selectedFile.actions, actionData].sort(
      (a, b) => new Date(b.actionDate) - new Date(a.actionDate)
    );
    const updated = { ...selectedFile, actions: updatedActions };
    replaceFile(selectedFile.fileId, updated);
    return { success: true };
  };

  const handleOpenDetails = (fileId) => {
    setSelectedFileId(fileId);
    navigate(`/files/${fileId}`);
  };

  const goHome = () => navigate('/');

  const handleFiltersChange = (nextFilters) => {
    setFilters(nextFilters);
    setSearchExecuted(false);
  };

  const executeSearch = () => setSearchExecuted(true);

  const showSearchResults = activeModule === 'search' && searchExecuted;

  return (
    <div className="app-shell">
      <PageHeader />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <StatsSummary totals={stats} />
              <div className="cta-row">
                <button
                  type="button"
                  className={`cta-btn ${activeModule === 'search' ? 'active' : ''}`}
                  onClick={() => setActiveModule('search')}
                >
                  <span>البحث عن الملفات</span>
                  <small>استكشف النتائج وافتح التفاصيل</small>
                </button>
                <button
                  type="button"
                  className={`cta-btn ${activeModule === 'add' ? 'active' : ''}`}
                  onClick={() => setActiveModule('add')}
                >
                  <span>إضافة ملف جديد</span>
                  <small>تعبئة النماذج المعتمدة</small>
                </button>
              </div>

              {activeModule === 'search' && (
                <>
                  <SearchPanel
                    filters={filters}
                    onChange={handleFiltersChange}
                    onSearch={executeSearch}
                    years={years}
                  />

                  {showSearchResults ? (
                    <FileList files={filteredFiles} onSelect={setSelectedFileId} onViewDetails={handleOpenDetails} />
                  ) : (
                    <section className="panel placeholder-panel">
                      <h3>ابدأ البحث</h3>
                      <p>حدّد معايير البحث واضغط زر "تنفيذ البحث" لاستعراض النتائج والتنقل لصفحة التفاصيل.</p>
                    </section>
                  )}
                </>
              )}

              {activeModule === 'add' && (
                <section className="panel add-panel">
                  <div className="panel-header">
                    <div>
                      <p className="eyebrow">إضافة ملف</p>
                      <h3>املأ بيانات الملف الأساسية ثم أضف التفاصيل المتقدمة</h3>
                      <p className="muted">
                        بعد الحفظ يمكنك الانتقال لعلامات المرفقات والأشخاص والإجراءات بنفس الجلسة أو من صفحة التفصيل.
                      </p>
                    </div>
                  </div>
                  <FormTabs
                    selectedFile={selectedFile}
                    statusOptions={STATUS_OPTIONS}
                    fileTypes={FILE_TYPES}
                    onAddFile={handleAddFile}
                    onAddAttachment={handleAddAttachment}
                    onAddPerson={handleAddPerson}
                    onAddAction={handleAddAction}
                  />
                </section>
              )}
            </>
          }
        />
        <Route
          path="/files/:fileId"
          element={
            <FileDetailsPage
              files={files}
              onStatusChange={updateFileStatus}
              onNavigateHome={goHome}
              onSelectFile={setSelectedFileId}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
