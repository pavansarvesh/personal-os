import asyncio
import os

import discord
from dotenv import load_dotenv

load_dotenv()

TOKEN = os.getenv("DISCORD_BOT_TOKEN")
CHANNEL_ID = os.getenv("DISCORD_CHANNEL_ID")
USER_ID = os.getenv("DISCORD_USER_ID")

if not TOKEN or not CHANNEL_ID or not USER_ID:
    raise RuntimeError(
        "Set DISCORD_BOT_TOKEN, DISCORD_CHANNEL_ID, and DISCORD_USER_ID in .env"
    )


async def main():
    intents = discord.Intents.default()

    async with discord.Client(intents=intents) as client:
        await client.login(TOKEN)

        channel = await client.fetch_channel(int(CHANNEL_ID))

        if not isinstance(channel, discord.abc.Messageable):
            raise RuntimeError("Configured channel cannot receive messages")

        await channel.send(
            f"⏰ **Personal OS Reminder Test**\n"
            f"Your reminder notification channel is working, <@{USER_ID}>!",
            allowed_mentions=discord.AllowedMentions(users=True),
        )

        print("Test notification sent successfully.")


asyncio.run(main())
