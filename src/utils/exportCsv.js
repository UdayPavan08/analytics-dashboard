/**
 * Exports data array to a downloadable CSV file.
 * @param {string} filename - The desired CSV file name (e.g. 'monthly_report.csv')
 * @param {Array<Object>} data - Array of data objects
 * @param {Array<{key: string, label: string}>} headers - Header definitions
 */
export function exportToCsv(filename, data, headers) {
  if (!data || !data.length) return;

  // Build CSV Header Row
  const headerRow = headers.map((h) => `"${h.label.replace(/"/g, '""')}"`).join(',');

  // Build CSV Data Rows
  const dataRows = data.map((row) =>
    headers
      .map((h) => {
        const val = row[h.key] !== undefined && row[h.key] !== null ? row[h.key] : '';
        const stringVal = String(val).replace(/"/g, '""');
        return `"${stringVal}"`;
      })
      .join(',')
  );

  // Combine into single CSV string
  const csvContent = [headerRow, ...dataRows].join('\n');

  // Create Blob and trigger browser download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
