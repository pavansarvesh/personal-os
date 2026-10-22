import asyncio
import os
from datetime import timezone

import discord
import httpx
from dotenv import load_dotenv

load_dotenv()

BACKEND_URL = os.getenv(
    "BACKEND_URL",
    "http://localhost:8000/api/v1",
).rstrip("/")

TOKEN = os.getenv("DISCORD_BOT_TOKEN")
USER_ID = os.getenv("DISCORD_USER_ID")
SERVER_ID = os.getenv("DISCORD_SERVER_ID")
CHANNEL_ID = os.getenv("DISCORD_CHANNEL_ID")

if not TOKEN or not USER_ID or not SERVER_ID:
    raise RuntimeError(
        "Missing DISCORD_BOT_TOKEN, DISCORD_USER_ID, or DISCORD_SERVER_ID in .env"
    )

if not CHANNEL_ID:
    raise RuntimeError("Missing DISCORD_CHANNEL_ID in .env")


class PersonalOSBot(discord.Client):
    async def setup_hook(self):
        # Start reminder polling once when the bot initializes.
        self.reminder_task = asyncio.create_task(self.poll_due_reminders())

    async def on_ready(self):
        print(f"Connected as {self.user}")
        print("Listening for your messages in PersonalOS.")
        print("Reminder polling is enabled (every 30 seconds).")

    async def poll_due_reminders(self):
        await self.wait_until_ready()

        async with httpx.AsyncClient(timeout=30.0) as client:
            while not self.is_closed():
                try:
                    response = await client.get(f"{BACKEND_URL}/reminders/due")
                    response.raise_for_status()
                    reminders = response.json()

                    if reminders:
                        channel = await self.fetch_channel(int(CHANNEL_ID))

                        if not isinstance(channel, discord.abc.Messageable):
                            raise RuntimeError(
                                "Configured Discord channel cannot receive messages."
                            )

                        for reminder in reminders:
                            title = reminder["title"]
                            remind_at = reminder["remind_at"]

                            await channel.send(
                                f"⏰ **Personal OS Reminder**\n"
                                f"**{title}**\n"
                                f"Scheduled time: {remind_at}\n"
                                f"<@{USER_ID}>",
                                allowed_mentions=discord.AllowedMentions(users=True),
                            )

                            # Acknowledge only after Discord successfully sends the message.
                            reminder_id = reminder["id"]

                            ack_response = await client.post(
                                f"{BACKEND_URL}/reminders/{reminder_id}/notified"
                            )
                            ack_response.raise_for_status()

                            print(f"Sent and acknowledged reminder: {title}")

                except (httpx.HTTPError, discord.DiscordException) as exc:
                    print(f"Reminder polling failed: {exc}")
                except (ValueError, KeyError, RuntimeError) as exc:
                    print(f"Reminder processing failed: {exc}")

                await asyncio.sleep(30)

    async def on_message(self, message: discord.Message):
        if message.author.bot:
            return

        # Only accept messages from your Discord account.
        if str(message.author.id) != USER_ID:
            return

        # Only accept messages from your PersonalOS server.
        if not message.guild or str(message.guild.id) != SERVER_ID:
            return

        content = message.content.strip()
        if not content:
            return

        print(f"Message received: {content}")

        payload = {
            "source": "discord",
            "channel": getattr(message.channel, "name", "unknown"),
            "channel_id": str(message.channel.id),
            "sender": str(message.author),
            "content": content,
            "timestamp": message.created_at.astimezone(timezone.utc).isoformat(),
        }

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    f"{BACKEND_URL}/integrations/messages/",
                    json=payload,
                )

            response.raise_for_status()
            print(f"FastAPI accepted message: {response.status_code}")

            await message.reply(
                "Ok",
                mention_author=True,
            )

        except httpx.HTTPError as exc:
            print(f"FastAPI request failed: {exc}")

            await message.reply(
                "❌ Failed to send to Personal OS. Check the backend logs.",
                mention_author=False,
            )


intents = discord.Intents.default()
intents.message_content = True

bot = PersonalOSBot(intents=intents)

if __name__ == "__main__":
    bot.run(TOKEN)
