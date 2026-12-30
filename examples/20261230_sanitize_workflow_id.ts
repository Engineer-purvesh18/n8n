type SanitizedResult = {
  original: string;
  sanitized: string;
};

function sanitizeWorkflowId(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-_]/g, '')
    .replace(/-+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
    .slice(0, 64);
}

const samples = [
  '  Weekly Report / Europe  ',
  'Client: ACME + Partners',
  '___Draft Workflow___',
];

const results: SanitizedResult[] = samples.map((original) => ({
  original,
  sanitized: sanitizeWorkflowId(original),
}));

for (const { original, sanitized } of results) {
  console.log(`${original} -> ${sanitized}`);
}
