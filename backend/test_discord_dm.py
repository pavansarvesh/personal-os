import asyncio
import os

import discord
from dotenv import load_dotenv

load_dotenv()

TOKEN = os.getenv("DISCORD_BOT_TOKEN")
USER_ID = os.getenv("DISCORD_USER_ID")
CHANNEL_ID = os.getenv("DISCORD_CHANNEL_ID")

if not TOKEN or not USER_ID or not CHANNEL_ID:
    raise RuntimeError(
        "DISCORD_BOT_TOKEN, DISCORD_USER_ID, or DISCORD_CHANNEL_ID is missing from .env"
    )


class ChannelTestClient(discord.Client):
    async def on_ready(self):
        try:
            channel = await self.fetch_channel(int(CHANNEL_ID))

            if not hasattr(channel, "send"):
                raise RuntimeError("Configured channel cannot receive messages.")

            await channel.send(
                f"<@{USER_ID}> 🔔 **Personal OS test notification**\n"
                "Discord channel notifications are connected successfully.",
                allowed_mentions=discord.AllowedMentions(users=True),
            )

            print("Test message posted and user mentioned.")
        except Exception as exc:
            print(f"Failed to post test message: {exc}")
        finally:
            await self.close()


async def main():
    client = ChannelTestClient(intents=discord.Intents.none())
    await client.start(TOKEN)


if __name__ == "__main__":
    asyncio.run(main())
