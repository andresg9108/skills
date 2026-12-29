import { useId, useRef, useState } from 'react';
import './picker.css';

type Item = { id: number; label: string; shelf: string };
const items: Item[] = [
  { id: 1, label: 'Pencil', shelf: 'A2' },
  { id: 2, label: 'Notebook', shelf: 'B1' },
];

function Picker({ label, onChoose }: { label: string; onChoose: (item: Item) => void }) {
  const title = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const revision = useRef(0);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const matches = items.filter(item => item.label.toLowerCase().includes(query.trim().toLowerCase()));

  function invalidate() {
    revision.current++;
    setStatus('');
  }

  async function choose(id: number) {
    const dialog = modal.current;
    const request = ++revision.current;
    setStatus('Loading details…');
    await new Promise(resolve => setTimeout(resolve, 200));
    if (!dialog?.open || modal.current !== dialog || request !== revision.current) return;
    const detail = items.find(item => item.id === id);
    if (!detail) {
      setStatus('Could not load details. Try again.');
      return;
    }
    onChoose(detail);
    dialog.close();
  }

  return <>
    <button type="button" onClick={() => { invalidate(); setQuery(''); modal.current?.showModal(); }}>{label}</button>
    <dialog ref={modal} className="inventory-picker" aria-labelledby={title}>
      <h1 id={title}>{label}</h1>
      <label>Search inventory <input type="search" autoFocus value={query} onChange={event => {
        invalidate();
        setQuery(event.target.value);
      }} /></label>
      <p role="status">{status || (matches.length === 0 ? 'No results.' : '')}</p>
      <ul>{matches.map(item => <li key={item.id}>
        <button type="button" onClick={() => void choose(item.id)}>Choose {item.label}</button>
      </li>)}</ul>
      <button type="button" onClick={() => modal.current?.close()}>Close</button>
    </dialog>
  </>;
}

export default function InventoryDemo() {
  const [selected, setSelected] = useState<Item>();
  const [rows, setRows] = useState<Item[]>([]);
  return <>
    <Picker label="Select item" onChoose={setSelected} />
    <p role="status">{selected ? `${selected.label}, shelf ${selected.shelf}` : 'No item selected.'}</p>
    <Picker label="Add inventory row" onChoose={item => setRows(previous =>
      previous.some(row => row.id === item.id) ? previous : [...previous, item])} />
    <table>
      <caption>Selected inventory rows</caption>
      <thead><tr><th scope="col">Item</th><th scope="col">Shelf</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}><td>{row.label}</td><td>{row.shelf}</td></tr>)}</tbody>
    </table>
  </>;
}
