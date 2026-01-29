export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const generateArchiveYear = (dateStr) => {
  const date = dateStr ? new Date(dateStr) : new Date();
  return date.getFullYear();
};

export const todayISO = () => new Date().toISOString().slice(0, 10);
