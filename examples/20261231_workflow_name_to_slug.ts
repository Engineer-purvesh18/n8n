type WorkflowValue = string | null | undefined;

function toWorkflowSlug(input: WorkflowValue): string {
  const normalized = (input ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized.slice(0, 64);
}

const examples = [
  "  Customer Onboarding Workflow  ",
  "Weekly Report: EU / North America",
  "   *** Demo   Workflow ***   ",
  null,
];

for (const value of examples) {
  console.log(JSON.stringify({ input: value, slug: toWorkflowSlug(value) }));
}
