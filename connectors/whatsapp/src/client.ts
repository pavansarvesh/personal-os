import makeWASocket, {
	DisconnectReason,
	GroupMetadata,
	useMultiFileAuthState,
} from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import P from "pino";
import QRCode from "qrcode";
import axios from "axios";
import { BACKEND_URL } from "./config";
import { shouldProcessGroup } from "./filter";

const groupCache = new Map<string, GroupMetadata>();

async function getGroupMetadata(
	sock: ReturnType<typeof makeWASocket>,
	jid: string,
): Promise<GroupMetadata> {
	const cached = groupCache.get(jid);
	if (cached) return cached;

	const metadata = await sock.groupMetadata(jid);
	groupCache.set(jid, metadata);

	return metadata;
}

function unwrapMessage(message: any): any {
	if (!message) return null;

	if (message.ephemeralMessage) {
		return unwrapMessage(message.ephemeralMessage.message);
	}

	if (message.viewOnceMessage) {
		return unwrapMessage(message.viewOnceMessage.message);
	}

	if (message.documentWithCaptionMessage) {
		return unwrapMessage(message.documentWithCaptionMessage.message);
	}

	return message;
}

function extractText(message: any): string {
	if (!message) return "";

	if (message.conversation) {
		return message.conversation;
	}

	if (message.extendedTextMessage?.text) {
		return message.extendedTextMessage.text;
	}

	if (message.imageMessage?.caption) {
		return message.imageMessage.caption;
	}

	if (message.videoMessage?.caption) {
		return message.videoMessage.caption;
	}

	if (message.documentMessage?.caption) {
		return message.documentMessage.caption;
	}

	return "";
}

export async function createClient() {
	console.log("Before auth");

	const { state, saveCreds } = await useMultiFileAuthState("auth");

	console.log("After auth");

	const sock = makeWASocket({
		auth: state,
		logger: P({ level: "silent" }),
	});

	// sock.ev.process(async (events) => {
	// 	console.log("========== EVENTS ==========");
	// 	console.log(Object.keys(events));

	// 	for (const [key, value] of Object.entries(events)) {
	// 		console.log(`\n--- ${key} ---`);
	// 		console.dir(value, { depth: null });
	// 	}
	// });

	sock.ev.on("creds.update", saveCreds);

	// 👇 Replace your existing connection.update handler with this
	sock.ev.on("connection.update", async (update) => {
		const { connection, lastDisconnect, qr } = update;

		console.log(update);

		if (qr) {
			console.log(
				await QRCode.toString(qr, {
					type: "terminal",
					small: true,
				}),
			);
		}

		if (connection === "open") {
			console.log("✅ Connected");
		}

		if (connection === "close") {
			const statusCode = (lastDisconnect?.error as Boom)?.output?.statusCode;
			// console.dir(lastDisconnect?.error, { depth: null });

			// const boom = lastDisconnect?.error as Boom;

			// console.log("Status:", boom?.output?.statusCode);
			// console.dir(boom?.data, { depth: null });

			if (statusCode !== DisconnectReason.loggedOut) {
				console.log("🔄 Reconnecting...");
				await createClient();
			} else {
				console.log("❌ Logged out");
			}
		}
	});

	sock.ev.on("messages.upsert", async ({ messages, type }) => {
		console.log("📨 messages.upsert", type, messages.length);
		if (type !== "notify") return;

		for (const msg of messages) {
			try {
				console.log("=================================");
				console.log("New WhatsApp event");

				const jid = msg.key.remoteJid;

				if (!msg.message) {
					console.log("❌ No message");
					continue;
				}

				if (!jid?.endsWith("@g.us")) {
					// console.log("❌ Not a group");
					continue;
				}

				if (!shouldProcessGroup(jid)) {
					// console.log("❌ Group not monitored:", jid);
					continue;
				}

				// if (msg.key.fromMe) {
				// 	console.log("❌ From me");
				// 	continue;
				// }

				console.log("✅ Passed filters");

				const metadata = await getGroupMetadata(sock, jid);

				const message = unwrapMessage(msg.message);
				const text = extractText(message);

				if (!text.trim()) {
					console.log("❌ Empty text");
					continue;
				}

				const payload = {
					source: "whatsapp",

					channel: metadata.subject,
					channel_id: metadata.id,

					sender: msg.pushName ?? "Unknown",

					content: text,

					timestamp: new Date(
						Number(msg.messageTimestamp) * 1000,
					).toISOString(),
				};

				const response = await axios.post(
					`${BACKEND_URL}/api/v1/integrations/messages/`,
					payload,
				);

				console.log("✅ Response:", response.status, response.data);
			} catch (err) {
				if (axios.isAxiosError(err)) {
					console.error("❌ Axios Error");
					console.error("Code:", err.code);
					console.error("Message:", err.message);
					console.error("Status:", err.response?.status);
					console.error("Data:", err.response?.data);
					console.error("URL:", err.config?.url);
				} else {
					console.error(err);
				}
			}
		}
	});

	return sock;
}
