type WorkflowNameParts = {
  original: string;
  slug: string;
};

function toWorkflowSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

const samples = [
  '  Build Customer Onboarding Workflow  ',
  'Release: Nightly/Preview #42',
  '   ',
];

const results: WorkflowNameParts[] = samples.map((original) => ({
  original,
  slug: toWorkflowSlug(original),
}));

for (const result of results) {
  console.log(`${JSON.stringify(result.original)} -> ${result.slug || '(empty slug)'}`);
}
