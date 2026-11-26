const tabs = document.querySelectorAll("[data-tab-target]");
const tab_container = document.getElementById("data_container");
const buttons = document.querySelectorAll(".date_selector_button");
const tabbuttons = document.querySelectorAll(".tab_buttons");
const strip = document.getElementById("date_selector_div")

var active_tab = ""

var response_cache = {}
const response_cache_max_age_sec = 60

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("active")) {
      button.classList.remove("active")
      tab_container.innerHTML = ``
    } else {
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active")
      
      days = Number(button.dataset.days);
      if (active_tab == "tab1") {
        get_and_show_extremes(days)
      } else if (active_tab == "tab2") {
        get_and_show_stddevs(days)
      }
    }    
  });
});

tabbuttons.forEach((button) => {
  button.addEventListener("click", () => {

    buttons.forEach((btn) => btn.classList.remove("active"));
    active_tab = button.dataset.action

    if (button.classList.contains("active")) {
      strip.style.display = "none"
      button.classList.remove("active");
      buttons.forEach((btn) => btn.classList.remove("active")); 
      tab_container.innerHTML = `` 
    } else {
      strip.style.display = "flex"
      tabbuttons.forEach((btn) => btn.classList.remove("active"));
      tab_container.innerHTML = `` 
      button.classList.add("active")
    }
  });
});

async function get_data(url, daydelta, cache_name) {
  let data
  if (`${cache_name}_${daydelta}` in response_cache && (parseInt(Date.now()/1000) - response_cache[`${cache_name}_${daydelta}_ts`]) < response_cache_max_age_sec) {
    cache_age_seconds = parseInt(Date.now()/1000) - response_cache[`${cache_name}_${daydelta}_ts`]
    data = response_cache[`${cache_name}_${daydelta}`]
    console.log(`Successfully fetched cache of extremes data from ${cache_age_seconds} seconds ago (limit is ${response_cache_max_age_sec} seconds)`)
  } else {
    const response = await fetch(url);
    data = await response.json();
    response_cache[`${cache_name}_${daydelta}`] = data
    response_cache[`${cache_name}_${daydelta}_ts`] = parseInt(Date.now()/1000)
  }
  
  return data
}

async function get_and_show_extremes(daydelta) {
  /*const url = `/api/fetch_minmax?ts=${parseInt(Date.now()/1000)}`;*/
  const url = `/api/stats/fetch_minmax?ts=${1778958801-(daydelta*86400)}`
  const data = await get_data(url, daydelta, "extremes")
  console.log(data);
  make_minmax_box(data);
}

async function get_and_show_stddevs(daydelta) {
  /*const url = `/api/fetch_sstddevs?ts=${parseInt(Date.now()/1000)}`;*/
  const url = `/api/stats/fetch_stddevs?ts=${1778958801-(daydelta*86400)}`;
  const data = await get_data(url, daydelta, "stddev")
  console.log(data)
  make_stddev_box(data);
}

function add_data_container_grid(num_columns) {
  let html = `
  <div class="data_column" id="name_column">
  </div>
  `

  for (let i = 1; i <= num_columns; i++) {
    html += `
      <div class="data_container_divider"></div>
      <div class="data_column" id="val${i}_column">
      </div>
    `;
  }

  tab_container.innerHTML = html
}

function create_databox(sensor_object, property, date = null) {
  const databox = document.createElement("div");
  databox.className = "data_box"
  const reading_box_value1 = document.createElement("div");
  var data = sensor_object["readings"][property]
  var unit = sensor_object["unit"]
  if (data % 1 === 0 || Number(data) == data) {
    reading_box_value1.textContent = data + " " + unit 
  } else if (Array.isArray(data) && data.length == 2) {
    reading_box_value1.textContent = data[0] + " - " + data[1] + " " + unit 
  } else {
    console.log(`Databox creator provided with incorrectly formatted data: ${data} instead of ${property}`)
  }
  databox.appendChild(reading_box_value1)

  if (date != null) {
    const reading_box_date1 = document.createElement("div");
    reading_box_date1.className = "data_box_date"
    reading_box_date1.textContent = sensor_object["readings"]["max_date"]
    databox.appendChild(reading_box_date1)
  }

  return databox
}

function make_minmax_box(datapacket) {
  add_data_container_grid(2)

  const name_column = document.getElementById("name_column")
  name_column.innerHTML = `<div class="data_box"></div>`
  const minimum_column = document.getElementById("val1_column")
  minimum_column.innerHTML = `<div class="data_box">Minimum</div>`
  const maximum_column = document.getElementById("val2_column")
  maximum_column.innerHTML = `<div class="data_box">Maximum</div>`

  for (const sensor_object of Object.values(datapacket)) {
    const namebox = document.createElement("div");
    namebox.className = "data_box"
    namebox.textContent = sensor_object["display_name"]

    name_column.appendChild(namebox)
    maximum_column.appendChild(create_databox(sensor_object, "max_reading", "max_date"))
    minimum_column.appendChild(create_databox(sensor_object, "min_reading", "min_date"))
};
}

function make_stddev_box(datapacket) {
  add_data_container_grid(4)

  const name_column = document.getElementById("name_column")
  name_column.innerHTML = `<div class="data_box"></div>`
  const avg_column = document.getElementById("val1_column")
  avg_column.innerHTML = `<div class="data_box">Average</div>`
  const stddev_column = document.getElementById("val2_column")
  stddev_column.innerHTML = `<div class="data_box">Std. dev.</div>`
  const band68_column = document.getElementById("val3_column")
  band68_column.innerHTML = `<div class="data_box">68% band</div>`
  const band95_column = document.getElementById("val4_column")
  band95_column.innerHTML = `<div class="data_box">95% band </div>`

  for (const sensor_object of Object.values(datapacket)) {
    const namebox = document.createElement("div");
    namebox.className = "data_box"
    namebox.textContent = sensor_object["display_name"]
    name_column.appendChild(namebox)

    avg_column.appendChild(create_databox(sensor_object, "avg"))
    stddev_column.appendChild(create_databox(sensor_object, "stddev"))
    band68_column.appendChild(create_databox(sensor_object, "band65"))
    band95_column.appendChild(create_databox(sensor_object, "band95"))
};
}