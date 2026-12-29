import { useRef, useState } from 'react';
import { scaleLinear } from 'd3';

const rows = [
  { id: 'p', item: 'Pencil', site: 'North', count: 7 },
  { id: 'n', item: 'Notebook', site: 'North', count: 0 },
  { id: 'f', item: 'Folder', site: 'South', count: 4 },
];

export default function InventoryReport() {
  const [site, setSite] = useState('');
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const lock = useRef(false);
  const visible = rows.filter(row => !site || row.site === site);
  const width = scaleLinear().domain([0, Math.max(1, ...visible.map(row => row.count))]).range([0, 200]);

  async function download() {
    if (lock.current) return;
    lock.current = true;
    setPending(true);
    setStatus('Preparing download…');
    try {
      const { default: ExcelJS } = await import('exceljs');
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('Inventory');
      sheet.addRow(['Item', 'Location', 'Quantity']);
      for (const row of visible) sheet.addRow([row.item, row.site, row.count]);
      const bytes = await workbook.xlsx.writeBuffer();
      const href = URL.createObjectURL(new Blob([bytes as ArrayBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      }));
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.download = 'inventory.xlsx';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(href), 60_000);
      setStatus('Workbook ready.');
    } catch {
      setStatus('Could not prepare the workbook. Try again.');
    } finally {
      lock.current = false;
      setPending(false);
    }
  }

  return <>
    <label>Location <select value={site} onChange={event => setSite(event.target.value)}>
      <option value="">All</option><option>North</option><option>South</option>
    </select></label>
    <svg aria-hidden="true" width="240" viewBox={`0 0 240 ${visible.length * 26}`}>
      {visible.map((row, index) => <rect key={row.id} x="0" y={index * 26} width={width(row.count)} height="20" />)}
    </svg>
    <table>
      <caption>Inventory quantities by item and location</caption>
      <thead><tr><th scope="col">Item</th><th scope="col">Location</th><th scope="col">Quantity</th></tr></thead>
      <tbody>{visible.map(row => <tr key={row.id}><td>{row.item}</td><td>{row.site}</td><td>{row.count}</td></tr>)}</tbody>
    </table>
    <button type="button" disabled={pending} onClick={() => void download()}>Download XLSX</button>
    <p role="status">{status}</p>
  </>;
}
