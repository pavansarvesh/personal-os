// import { MONITORED_GROUP_IDS } from "./config";

// export function shouldProcessGroup(groupId: string) {
// 	return MONITORED_GROUP_IDS.includes(groupId);
// }

import { MONITORED_GROUP_IDS } from "./config";

export function shouldProcessGroup(groupId: string) {
	console.log("Incoming:", groupId);
	console.log("Configured:", MONITORED_GROUP_IDS);

	return MONITORED_GROUP_IDS.includes(groupId);
}
