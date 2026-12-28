type SlugOptions = {
  maxLength?: number;
};

function toWorkflowSlug(name: string, options: SlugOptions = {}): string {
  const maxLength = options.maxLength ?? 64;

  const slug = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, maxLength);

  return slug;
}

const examples = [
  'My Awesome Workflow!',
  '  Publish   Weekly Report  ',
  'Deploy/API v2 @ staging',
];

for (const name of examples) {
  const slug = toWorkflowSlug(name);
  console.log(`${name} -> ${slug}`);
}
