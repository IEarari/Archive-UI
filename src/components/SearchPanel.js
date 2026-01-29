import { PARTY_OPTIONS } from '../data/referenceData';

const SearchPanel = ({ filters, onChange, years, onSearch }) => {
  const update = (field, value) => onChange({ ...filters, [field]: value });

  return (
    <section className="panel search-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">البحث المتقدم</p>
          <h3>استعلام متعدد المعايير</h3>
        </div>
        <span className="badge ghost">المعايير قابلة للجمع</span>
      </div>

      <div className="filter-grid">
        <label>
          السنة الأرشيفية
          <select value={filters.archiveYear} onChange={(e) => update('archiveYear', e.target.value)}>
            <option value="الكل">الكل</option>
            {years.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>
        </label>
        <label>
          حالة الملف
          <select value={filters.status} onChange={(e) => update('status', e.target.value)}>
            <option value="الكل">الكل</option>
            <option value="قيد العمل">قيد العمل</option>
            <option value="عالق">عالق</option>
            <option value="مؤرشف">مؤرشف</option>
          </select>
        </label>
        <label>
          رقم الملف
          <input value={filters.fileId} onChange={(e) => update('fileId', e.target.value)} placeholder="مثال: A-2026-001" />
        </label>
        <label>
          موضوع الملف
          <input value={filters.title} onChange={(e) => update('title', e.target.value)} placeholder="كلمات مفتاحية" />
        </label>
        <label>
          نوع المرفق
          <select value={filters.attachmentType} onChange={(e) => update('attachmentType', e.target.value)}>
            <option value="الكل">الكل</option>
            <option value="وارد">وارد</option>
            <option value="صادر">صادر</option>
          </select>
        </label>
        <label>
          تاريخ المرفق
          <input type="date" value={filters.documentDate} onChange={(e) => update('documentDate', e.target.value)} />
        </label>
        <label>
          أي جزء من اسم الشخص
          <input value={filters.personName} onChange={(e) => update('personName', e.target.value)} placeholder="الاسم" />
        </label>
        <label>
          رقم الهوية
          <input value={filters.nationalId} onChange={(e) => update('nationalId', e.target.value)} placeholder="10 أرقام" maxLength={10} />
        </label>
        <label>
          رقم صادر/وارد
          <input value={filters.referenceNumber} onChange={(e) => update('referenceNumber', e.target.value)} placeholder="مثال: IN-2026-01" />
        </label>
        <label>
          الجهة ذات العلاقة
          <select value={filters.party} onChange={(e) => update('party', e.target.value)}>
            <option value="الكل">الكل</option>
            {PARTY_OPTIONS.map((party) => (
              <option key={party} value={party}>
                {party}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="search-actions">
        <div>
          <p className="muted">يمكنك الجمع بين أكثر من معيار قبل تنفيذ البحث.</p>
        </div>
        <button type="button" className="primary-btn" onClick={onSearch}>
          تنفيذ البحث
        </button>
      </div>
    </section>
  );
};

export default SearchPanel;
