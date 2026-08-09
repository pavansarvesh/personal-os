from datetime import UTC, datetime


def calculate_score(task):
    score = 0

    # 1 = highest priority
    score += (11 - task.priority) * 20

    if task.due_date:
        hours_left = (task.due_date - datetime.now(UTC)).total_seconds() / 3600

        if hours_left <= 0:
            score += 100
        elif hours_left <= 24:
            score += 75
        elif hours_left <= 72:
            score += 50
        elif hours_left <= 168:
            score += 25

    score += min(task.times_postponed, 10) * 5

    return score
