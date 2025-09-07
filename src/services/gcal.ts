// Aquí iría la integración real con Google Calendar mediante OAuth (server-side recomendado).
// Idea: enviar al backend un payload con los bloques "fixed" para crear eventos con prefijo [Plan].
export async function exportToGoogleCalendar(payload: unknown){
console.log('Export payload', payload)
	// TODO: llamar a tu backend /api/export-gcal
}
