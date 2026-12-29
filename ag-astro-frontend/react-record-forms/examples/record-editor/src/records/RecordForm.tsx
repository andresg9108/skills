import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import type { Draft } from './transport';

type Props = {
  initialTitle: string;
  submitLabel: string;
  onSave: (draft: Draft) => Promise<void>;
};

export default function RecordForm({ initialTitle, submitLabel, onSave }: Props) {
  const id = useId();
  const titleInput = useRef<HTMLInputElement>(null);
  const quantityInput = useRef<HTMLInputElement>(null);
  const locked = useRef(false);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [fieldError, setFieldError] = useState('');
  const [rowError, setRowError] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => setReady(true), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || locked.current) return;

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get('title') ?? '').trim();
    const quantities = formData.getAll('quantity').map(value => {
      const text = String(value).trim();
      return text ? Number(text) : NaN;
    });
    setError('');
    setStatus('');
    if (!title) {
      setFieldError('Enter a name that is not blank.');
      return;
    }
    if (quantities.length !== 1 || quantities.some(value => !Number.isSafeInteger(value) || value < 0)) {
      setRowError('Enter a nonnegative whole quantity.');
      return;
    }
    locked.current = true;
    setPending(true);
    setStatus('Saving…');
    try {
      await onSave({ title, quantities });
      setStatus('Record saved.');
    } catch {
      setStatus('');
      setError('Could not save the record. Try again.');
    } finally {
      locked.current = false;
      setPending(false);
    }
  }

  useEffect(() => {
    if (fieldError) titleInput.current?.focus();
  }, [fieldError]);

  useEffect(() => {
    if (rowError) quantityInput.current?.focus();
  }, [rowError]);

  return (
    <>
      <p role="status">{status}</p>
      <p role="alert">{error}</p>
      <form method="post" onSubmit={submit} aria-busy={pending}>
        <fieldset disabled={!ready || pending}>
          <legend>Record details</legend>
          <label htmlFor={id}>Name (required)</label>
          <input ref={titleInput} id={id} name="title" required defaultValue={initialTitle}
            aria-invalid={Boolean(fieldError)} aria-describedby={fieldError ? `${id}-error` : undefined}
            onChange={() => setFieldError('')} />
          {fieldError && <p id={`${id}-error`}>{fieldError}</p>}
          <table>
            <caption>Stock rows</caption>
            <thead><tr><th scope="col">Item</th><th scope="col">Quantity</th></tr></thead>
            <tbody><tr><th scope="row">Pencil</th><td>
              <input ref={quantityInput} name="quantity" inputMode="numeric" defaultValue="1" aria-label="Pencil quantity"
                aria-invalid={Boolean(rowError)} aria-describedby={rowError ? `${id}-row-error` : undefined}
                onChange={() => setRowError('')} />
              {rowError && <p id={`${id}-row-error`}>{rowError}</p>}
            </td></tr></tbody>
          </table>
          <button type="submit">{submitLabel}</button>
        </fieldset>
      </form>
    </>
  );
}
