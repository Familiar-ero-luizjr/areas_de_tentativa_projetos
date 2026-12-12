function normalizeHealth(value) {
 if (!value || value.status !== 'ok' || value.service !== 'mock-central' || value.mode !== 'technical-proof') throw new Error('Resposta incompatível');
 return {status: value.status, service: value.service, mode: value.mode};
}
module.exports = { normalizeHealth };
