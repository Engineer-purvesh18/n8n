type WorkflowNameSlugResult = {
  input: string;
  slug: string;
};

/**
 * Convert a workflow name into a filesystem-safe slug.
 * - trims leading/trailing whitespace
 * - lowercases the name
 * - replaces whitespace with single dashes
 * - removes unsupported characters
 * - collapses repeated dashes
 * - trims dashes from the ends
 * - caps the result at 64 characters
 */
export function toWorkflowNameSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-_]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

const examples: WorkflowNameSlugResult[] = [
  { input: 'Daily ETL Pipeline', slug: toWorkflowNameSlug('Daily ETL Pipeline') },
  { input: '  Customer Onboarding: Europe / West  ', slug: toWorkflowNameSlug('  Customer Onboarding: Europe / West  ') },
  { input: 'Very   Long   Workflow   Name '.repeat(4), slug: toWorkflowNameSlug('Very   Long   Workflow   Name '.repeat(4)) },
];

for (const example of examples) {
  // eslint-disable-next-line no-console
  console.log(`${example.input} -> ${example.slug}`);
}
