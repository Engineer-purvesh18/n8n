type WebhookPayload = {
	name?: string;
	status?: string;
	timestamp?: string;
};

function buildResponse(payload: WebhookPayload): { message: string; receivedAt: string } {
	const name = (payload.name ?? 'workflow').trim() || 'workflow';
	const status = (payload.status ?? 'ok').trim() || 'ok';
	const receivedAt = payload.timestamp ?? new Date().toISOString();

	return {
		message: `Received ${status} event for ${name}`,
		receivedAt,
	};
}

const samplePayload: WebhookPayload = {
	name: 'Daily Sync',
	status: 'completed',
	timestamp: '2026-12-27T00:00:00.000Z',
};

const response = buildResponse(samplePayload);

console.log(JSON.stringify(response, null, 2));
