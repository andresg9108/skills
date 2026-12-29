import RecordForm from './RecordForm';
import { updateRecord, type RecordItem } from './transport';

export default function EditRecord({ record }: { record: RecordItem }) {
  return <RecordForm key={record.id} initialTitle={record.title} submitLabel="Save changes"
    onSave={draft => updateRecord(record.id, draft)} />;
}
