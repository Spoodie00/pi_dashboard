from datetime import datetime

curr_time = datetime.now()
midnight = datetime.combine(curr_time, datetime.min.time())
midnight_time = int(midnight.timestamp())

print(datetime.min.time())