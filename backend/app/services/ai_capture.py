from datetime import datetime
from zoneinfo import ZoneInfo

from app.models.capture import Capture
from app.schemas.analysis import AnalysisResult
from app.services.gemini_provider import GeminiProvider


class AICaptureAnalyzer:
    def __init__(self):
        self.provider = GeminiProvider()

    def analyze(self, capture: Capture) -> AnalysisResult:

        # use India Standard Time
        now_ist = datetime.now(ZoneInfo("Asia/Kolkata"))
        today = now_ist.strftime("%Y-%m-%d")
        current_time = now_ist.isoformat()
        prompt = f"""
You are Personal OS.

Analyze the following captured message.

Determine whether it is:
- task
- reminder
- calendar
- project
- ignore

Return ONLY valid JSON matching this schema:

{{
  "type": "...",
  "title": "...",
  "description": "...",
  "priority": 1,
  "confidence": 0.95,
  "due_date": null
}}

Current date in India: {today}
Current date and time in India: {current_time}
Timezone: Asia/Kolkata (IST, UTC+05:30).

Resolve all relative dates and times using the current date and time in India.

For reminders:
- Interpret times such as "7 PM" as 7 PM IST.
- Resolve relative dates such as "tomorrow" using the Indian calendar.
- Return due_date as an ISO 8601 datetime with the correct UTC offset (+05:30).
- Example: 2026-10-23 7:00 PM IST must be returned as
  "2026-10-23T19:00:00+05:30".
- Never interpret an unspecified timezone as UTC.
- If the message contains a recognizable reminder time, do not return null.

If the message says:

today
tomorrow
Friday
next Monday
5 Aug
August 5th

convert it to ISO8601.

Never return null if the message contains a recognizable deadline.

Priority Scale (Personal OS)

1  = Highest priority
     • Emergency
     • Due today
     • Critical deadline

2  = Very High
     • Due tomorrow
     • Interview within 24 hours

3  = High
     • Due within 3 days

4  = Medium-High
     • Due this week

5  = Medium

6  = Medium-Low

7  = Low

8  = Very Low

9  = Optional

10 = Informational / Reference only

Always use this scale.
Do not invent your own priority system.

Message:
{capture.content}
"""

        response = self.provider.generate(prompt)

        response = response.strip()

        if response.startswith("```"):
            response = response.split("\n", 1)[1]
            response = response.rsplit("```", 1)[0].strip()

        return AnalysisResult.model_validate_json(response)
