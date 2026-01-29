const StatCard = ({ label, value, hint }) => (
  <div className="stat-card">
    <p className="eyebrow">{hint}</p>
    <h2>{value}</h2>
    <p className="muted">{label}</p>
  </div>
);

const StatsSummary = ({ totals }) => {
  return (
    <section className="stats-grid">
      <StatCard label="إجمالي الملفات" value={totals.total} hint="نظرة عامة" />
      <StatCard label="ملفات قيد العمل" value={totals.inProgress} hint="متابعة الإنجاز" />
      <StatCard label="ملفات عالقة" value={totals.blocked} hint="مراجعة" />
      <StatCard label="ملفات مؤرشفة" value={totals.archived} hint="جاهز للإغلاق" />
    </section>
  );
};

export default StatsSummary;
