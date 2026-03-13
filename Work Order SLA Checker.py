
def get_sla_hours(priority):
    sla_map = {1: 4, 2: 8, 3: 24, 4: 72}
    return sla_map.get(priority, -1)
print(get_sla_hours(1))   
print(get_sla_hours(3))   
print(get_sla_hours(9))   