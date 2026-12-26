type WorkflowLike = {
  name: string;
};

/**
 * Convert a workflow name into a filesystem-safe slug.
 *
 * Rules:
 * - trim surrounding whitespace
 * - lowercase the text
 * - replace whitespace with single dashes
 * - remove unsupported characters
 * - collapse repeated dashes
 * - trim leading/trailing dashes
 * - cap the result at 64 characters
 */
export function workflowNameToSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);
}

const examples: WorkflowLike[] = [
  { name: '  My New Workflow!  ' },
  { name: 'Customer Onboarding / v2' },
  { name: 'A very long workflow name that should be shortened to fit safely in sixty-four characters' },
];

for (const workflow of examples) {
  console.log(`${workflow.name} -> ${workflowNameToSlug(workflow.name)}`);
}
