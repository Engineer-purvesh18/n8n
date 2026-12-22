export function sanitizeWorkflowName(name: string): string {
	return name
		.trim()
		.replace(/\s+/g, "-")
		.replace(/[^a-zA-Z0-9._-]/g, "")
		.replace(/-+/g, "-")
		.slice(0, 64);
}

if (require.main === module) {
	const input = process.argv.slice(2).join(" ") || "My n8n Workflow!";
	console.log(sanitizeWorkflowName(input));
}
