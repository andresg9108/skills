import RecordForm from './RecordForm';
import { createRecord } from './transport';

export default function CreateRecord() {
  return <RecordForm initialTitle="" submitLabel="Create record" onSave={createRecord} />;
}
