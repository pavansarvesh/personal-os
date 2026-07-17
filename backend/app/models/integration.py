from datetime import datetime
from pydantic import BaseModel


class IncomingMessage(BaseModel):
    source: str
    channel: str
    channel_id: str
    sender: str
    content: str
    timestamp: datetime