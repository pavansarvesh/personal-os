from pydantic import BaseModel
from datetime import datetime

class IncomingMessage(BaseModel):
    source: str
    channel: str
    sender: str
    content: str
    timestamp: datetime