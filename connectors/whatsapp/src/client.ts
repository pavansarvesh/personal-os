import makeWASocket, {
	DisconnectReason,
	useMultiFileAuthState,
} from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import P from "pino";
import QRCode from "qrcode";

export async function createClient() {
	console.log("Before auth");

	const { state, saveCreds } = await useMultiFileAuthState("auth");

	console.log("After auth");

	const sock = makeWASocket({
		auth: state,
		logger: P({ level: "silent" }),
	});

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

			if (statusCode !== DisconnectReason.loggedOut) {
				console.log("🔄 Reconnecting...");
				await createClient();
			} else {
				console.log("❌ Logged out");
			}
		}
	});

	sock.ev.on("messages.upsert", async ({ messages, type }) => {
		if (type !== "notify") return;

		const msg = messages[0];

		if (!msg.message) return;

		const jid = msg.key.remoteJid;

		if (!jid?.endsWith("@g.us")) return;

		// Ignore encryption/system messages
		if (!msg.message.conversation && !msg.message.extendedTextMessage?.text) {
			return;
		}

		const metadata = await sock.groupMetadata(jid);

		const text =
			msg.message.conversation ?? msg.message.extendedTextMessage?.text ?? "";

		console.log({
			group: metadata.subject,
			groupId: metadata.id,
			sender: msg.pushName,
			text,
			timestamp: msg.messageTimestamp,
		});
	});

	return sock;
}
