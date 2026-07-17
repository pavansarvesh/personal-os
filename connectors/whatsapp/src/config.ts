// export const config = {
// 	backendUrl: process.env.BACKEND_URL ?? "http://localhost:8000/api/v1",

// 	monitoredGroups: (process.env.MONITORED_GROUPS ?? "")
// 		.split(",")
// 		.map((g) => g.trim())
// 		.filter(Boolean),
// };

import dotenv from "dotenv";

dotenv.config();

export const BACKEND_URL = process.env.BACKEND_URL!;

function parseCsv(value: string | undefined): string[] {
	return (
		value
			?.split(",")
			.map((x) => x.trim())
			.filter(Boolean) ?? []
	);
}

export const MONITORED_GROUP_IDS =
	parseCsv(process.env.MONITORED_GROUP_IDS) ||
	parseCsv(process.env.BATCHRED_GROUPS_IDS);
