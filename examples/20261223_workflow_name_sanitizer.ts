export function sanitizeWorkflowName(input: string, maxLength = 64): string {
  const trimmed = input.trim();
  const dashed = trimmed
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_-]/g, '');

  return dashed.slice(0, maxLength);
}

if (require.main === module) {
  const examples = [
    '  My Workflow Name!  ',
    'n8n / Demo: Export #1',
    'This is a very long workflow name that should be truncated after sixty-four characters total',
  ];

  for (const example of examples) {
    console.log(`${example} -> ${sanitizeWorkflowName(example)}`);
  }
}
