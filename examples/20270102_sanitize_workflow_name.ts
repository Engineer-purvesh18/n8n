function sanitizeWorkflowName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-_]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

const samples = [
  '  My New Workflow!  ',
  'Invoice Sync / Nightly',
  '---Already--slugified---',
];

for (const sample of samples) {
  console.log(`${sample} => ${sanitizeWorkflowName(sample)}`);
}
