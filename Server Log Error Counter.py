def count_log_levels(logs):
    counts = {}
    for line in logs:
        level = line.split(':')[0]
        counts[level] = counts.get(level, 0) + 1
    return counts
logs = ["ERROR: disk full", "INFO: started",
        "ERROR: timeout", "WARN: low memory"]
print(count_log_levels(logs)) 