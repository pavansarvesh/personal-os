def calculate_score(task):
    score = 0

    score += task.priority * 20

    if task.due_date:
        ...

    score += task.times_postponed * 5

    return score
