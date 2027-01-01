function slugifyWorkflowName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

const examples = [
  '  My New Workflow  ',
  'Invoice Sync / Europe',
  '---Draft---Flow---',
];

for (const example of examples) {
  console.log(`${example} -> ${slugifyWorkflowName(example)}`);
}
