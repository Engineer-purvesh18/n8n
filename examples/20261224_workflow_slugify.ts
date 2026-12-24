/**
 * Sanitizes a workflow name so it can safely be used as a filename or identifier.
 */
function slugifyWorkflowName(name: string): string {
  const cleaned = name
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9-_]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  return cleaned.slice(0, 64);
}

const examples = [
  '  My Workflow  ',
  'Invoice / Export & Sync',
  '🚀 Launch  Plan   2026',
];

for (const input of examples) {
  console.log(`${input} -> ${slugifyWorkflowName(input)}`);
}
