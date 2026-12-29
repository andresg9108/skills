export type Draft = { title: string; quantities: number[] };
export type RecordItem = { id: string; title: string };

async function simulateSave(draft: Draft) {
  await new Promise(resolve => setTimeout(resolve, 700));
  if (draft.title.toLowerCase() === 'offline') throw new Error('Simulated network failure');
}

export async function createRecord(draft: Draft) {
  await simulateSave(draft);
}

export async function updateRecord(id: string, draft: Draft) {
  if (id !== 'p1') throw new Error('Record not found');
  await simulateSave(draft);
}
