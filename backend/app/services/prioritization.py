# services/prioritization.py
from datetime import datetime, UTC


def calculate_score(task):
    score = 0

    # manual priority (0-10)
    score += task.priority * 20

    # due date pressure
    if task.due_date:
        days_left = (task.due_date - datetime.now(UTC)).days

        if days_left <= 0:
            score += 100
        elif days_left <= 1:
            score += 75
        elif days_left <= 3:
            score += 50
        elif days_left <= 7:
            score += 25

    # user keeps postponing
    score += task.times_postponed * 5

    return score
