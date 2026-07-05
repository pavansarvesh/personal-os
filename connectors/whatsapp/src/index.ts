import { createClient } from "./client";

async function main() {
	console.log("🚀 Starting WhatsApp connector...");
	await createClient();
}

main().catch(console.error);
