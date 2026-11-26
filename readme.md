<h1>TODO:</h1>

<h2>Live data:</h2>

- Nothing

<h2>Historical data:</h2>

- Heatmap last 30 days to visualize average temps for the period
- Heatmap of hour-by-hour average last x days?
- Column plot to visualize distro of avg temps during last 30 days

<h2>Misc:</h2>

- Change the "get sensor på alias" method to work with the DB name
- Expand stats page
- Average data around wake-up and bedtime
- It is possible to estimate when im home or asleep?
- Correlation matrix
- Make debugger (start/stop measurements of specified sensor every x seconds and plot it)
- Split temperature dashboard into a separate module and make a landing page which directs you to different modules
- Replay module (display new reading every x seconds within a specific historic time segment)
- Use average loop run time last x loops to adjust sleep time accordingly as to meet goal sleep time
- Gmail or discord bot to check status when away
- Refactor all code to better adhere to best practices and style guides
- Refactor all JS scripts and HTML/CSS code.
- Log any change in sensor alias or position as to keep db working when moved
- Get live data order correct
- Add synthetic sensors like floor/roof delta
- Make data transfer tool to generate data for synthetic sensors with historical data
- Plot other significant data like stddev, stabilityscore, averages etc
- Sensor selector on mainpage
- Click metric and see the raw data as a way to troubleshoot
- Sensor histogram for a visual representation of the distribution of readings per sensor
  - also a visual std-dev plot on top of the histogram, being interactive
- p10, p50 and p90 values per sensor

<h2>One day:</h2>

- Hourly average compared to normal average this time of night
- Separate main table into yearly main tables
- Weather forecast module
- External temp
- Log forecasted temp
- synthetic delta sensor for ext and forecasted temp
- Wind measurements
- Add more sensors
- Forecasted vs actual conditions
- Profile scripts to reduce compute effort where possible (Low granularity)
- Profile scripts to reduce compute effort where possible (High granularity)

<h2>New Modules:</h2>

- Notification system
  - use gotify or ntfy.sh or something to send alerts to phone (discord webhook alternatively?)
  - Determine if its possible to send commands back to server and get a response

- Politiloggen dashboard
  - Collect and store events nearby
  - Display on map
  - Send email to user when specific event category is logged

- Electricity spot price widget
  - Small widget on dashboard showing live electricity price

- Public transport and busstop dashboard
  - Set target departure to recieve warnings
  - Track location of said bus
  - Store and plot delay data
  - Departure board

- Pantry storage system
  - sort by location/date/category
  - Stats regarding what i have eaten
  - Suggest meals using the ingredients i have in store
  - Image recognition to find expiration dates and whether its BB or use by
  - Recipe checker => scrapes website for ingredients and checks whether everything is in stock
  - X items closest to their expiry date?
  - Recipt scanner to track data
  - Estimate when thing will run out given previous trends
  - Input recipe and tell me what i need to buy

- Alert module
  - Warnings and alerts on a central page so they can be analyzed and cleared

- FR24
  - closest plane etc

- Device monitor amd cyber stuff
  - CPU, RAM, disk stats
  - SD card health
  - Flask uptime
  - DB size growth
  - View error logs
  - WiFi scanner and visualization tool

- Weather module
  - Predict/list rain/snow during the day

- Grocery store module (kassal.app)
  - Integrate with pantry storage module to get item names using EAN code
  - Track price of most bought items over time using a cron job or similar
  - Log and plot stats of shopping trips
  - Auto-add to DB using computer vision and reciepts
  - Compare prices between stores
  - Burn-rate logging the consumption-rate of items
  - Alert when stock is low
  - Unitprice normalization
  - Can i somehow aggregate my consumables and cross-reference with discounts to know when to buy stuff

- FINN module
  - Track price of items over time
  - Alerts for really cheap listing
  - Stats on median list time, how quickly it sells, etc
  - Track price of individual listings and alert when price drops
  - Active inventory stats on Finn
  - Extract more trends using said data
  - Exclude mode to exclude tags i dont want
  - Log descriptions of all items
  - Store all avaliable data about a listing to ensure it isnt lost if deleted and reposted

- Reddit tracker
  - Stats on /r/norge
  - Plot share of domains of links posted?
  - Use "best X" threads to map sentiment and pin down user favorites on a live map
  - Stats for users/comments/activity/timeofday etc?

<h2>Completed items:</h2>

- ~~Map interesting data regarding time/delta/other stuff since last peak or valley? See messenger dates jan 5th~~
- ~~Rate of change last x minutes~~
- ~~Degree hours in some way? (hours under x degrees within this period)~~
- ~~Stability score a la "1/stdavg"~~
- ~~Some kind of "temperature rise last hour for mainpage samt grader per min/time~~
- ~~Estimate energi in the system using volume of air~~
- ~~Calculate data regarding room energy and try to estimate heat input/output into the system~~
- ~~Deprecate storage_functions.py~~
- ~~Deprecate sensors.py~~
- ~~Refactor app.py~~
- ~~Merge old data to new DB data structure~~
- ~~Need new naming scheme for sensors datalogger.py~~
- ~~Refactor datalogger.py for it to easier adapt to different and new sensors~~
- ~~Make all historical data timescopes functional~~
- ~~Merge old data~~
- ~~data_logger.py status indicator~~
