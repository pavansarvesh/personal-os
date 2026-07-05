export const config = {
	backendUrl: process.env.BACKEND_URL ?? "http://localhost:8000/api/v1",

	monitoredGroups: (process.env.MONITORED_GROUPS ?? "")
		.split(",")
		.map((g) => g.trim())
		.filter(Boolean),
};
