//
const theme = document.querySelector(".theme");
const moon = document.querySelector(".moon");
const savedTheme = localStorage.getItem("theme") || "dark";

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  moon.setAttribute("data-lucide", "sun");
}
theme.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  if (document.body.classList.contains("light-theme")) {
    localStorage.setItem("theme", "light");
    moon.setAttribute("data-lucide", "sun");
  } else {
    localStorage.setItem("theme", "dark");
    moon.setAttribute("data-lucide", "moon");
  }
});

//
const greet = document.querySelector(".greet");
const greet2 = document.querySelector("#greet");
const hrs = document.querySelector(".hrs");
const min = document.querySelector(".min");
const am_pm = document.querySelector(".am-pm");
const sec = document.querySelector(".sec");
const date = document.querySelectorAll(".date");
// buttons
const back_btn = document.querySelectorAll(".back-btn");
const dashboard_btn = document.querySelector(".dashboard-btn");
const todo_btn = document.querySelectorAll(".todo-btn");
const daily_btn = document.querySelectorAll(".daily-btn");
const timer_btn = document.querySelectorAll(".timer-btn");
const goal_btn = document.querySelectorAll(".goal-btn");
const motivation_btn = document.querySelectorAll(".motivation-btn");
const weather_btn = document.querySelectorAll(".weather-btn");
const big_timer = document.getElementById("big-timer");
var active = dashboard_btn;
// pages
const todo_display = document.querySelector(".todo-display");
const daily_planner_display = document.querySelector(".daily-planner-display");
const daily_goal_display = document.querySelector(".daily-goal-display");
const motivation_display = document.querySelector(".motivation-display");
const weather_display = document.querySelector(".weather-display");
const pomodoro_display = document.querySelector(".pomodoro-display");
const main_dash_board_display = document.querySelector(
  ".main-dash-board-display",
);

var presentPage = main_dash_board_display;
// Timer buttons
const timer = document.querySelector("#timer");
const session = document.querySelector("#session");
const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");
const circle = document.querySelector("#progress-circle");
var active_timer = pause;
const tody_goal = document.querySelector(".tody-goal");

// Timer variables
const defaultTime = 25 * 60; // 25 minutes
let timeLeft = defaultTime;
let interval = null;
let isRunning = false;
// circle progress
const radius = 120;
const circumference = 2 * Math.PI * radius;
circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = 0;

// Todo - List
const todo_form = document.querySelector(".todo-form");
// todo - list
const list_tasks = document.querySelector(".list-tasks");
// daily-planner
const daily_planner = document.querySelector(".daily-planner");
const planner = JSON.parse(localStorage.getItem("planner")) || {
  "8AM": "",
  "9AM": "",
  "10AM": "",
  "11AM": "",
  "12PM": "",
  "1PM": "",
  "2PM": "",
  "3PM": "",
  "4PM": "",
  "5PM": "",
  "6PM": "",
  "7PM": "",
  "8PM": "",
  "9PM": "",
};
localStorage.setItem("planner", JSON.stringify(planner));
const plannerTimes = Object.keys(planner);
// daily-goal
const daily_goal_form = document.querySelector(".daily-goal-head");
const goals = JSON.parse(localStorage.getItem("goals")) || [];

const goals_container = document.querySelector(".goals-container");
// motivation
const quotes = [
  {
    quote:
      "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
  },
  {
    quote:
      "Success doesn't come from what you do occasionally. It comes from what you do consistently.",
    author: "Marie Forleo",
  },
  {
    quote:
      "Small daily improvements are the key to staggering long-term results.",
    author: "Robin Sharma",
  },
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    quote: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    quote: "Dream big. Start small. Act now.",
    author: "Robin Sharma",
  },
  {
    quote: "Your only limit is your mind.",
    author: "Unknown",
  },
  {
    quote: "Push yourself because no one else is going to do it for you.",
    author: "Unknown",
  },
  {
    quote: "Difficult roads often lead to beautiful destinations.",
    author: "Zig Ziglar",
  },
  {
    quote: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    quote: "Focus on progress, not perfection.",
    author: "Unknown",
  },
  {
    quote: "A year from now you'll wish you had started today.",
    author: "Karen Lamb",
  },
  {
    quote: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    quote: "Work hard in silence. Let success make the noise.",
    author: "Frank Ocean",
  },
  {
    quote:
      "You don't have to be great to start, but you have to start to be great.",
    author: "Zig Ziglar",
  },
  {
    quote: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
  {
    quote: "Discipline is remembering what you want.",
    author: "David Campbell",
  },
  {
    quote: "The pain of discipline is far less than the pain of regret.",
    author: "Sarah Bombell",
  },
  {
    quote: "Consistency beats intensity.",
    author: "Unknown",
  },
  {
    quote: "Your habits determine your future.",
    author: "Jack Canfield",
  },
];
const change_quote = document.querySelector(".change-quote");
const quote = document.querySelector(".quote");
const author = document.querySelector(".author");

// todos from LocalStorage
const todos = JSON.parse(localStorage.getItem("todos")) || [];
// weather
const city = document.getElementById("city");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feels-like");
const weatherIcon = document.querySelector(".weather-icon i");

setInterval(() => {
  let date = new Date();
  let hour = date.getHours();
  min.innerHTML = String(date.getMinutes()).padStart(2, "0");
  sec.innerHTML = String(date.getSeconds()).padStart(2, "0");
  const preriod = hour >= 12 ? "PM" : "AM";
  let hours = hour % 12;
  hours = hours == 0 ? 12 : hours;
  hrs.innerHTML = String(hours).padStart(2, "0");
  am_pm.innerHTML = preriod;
  let timeString = `<span class="hrs">${String(hours).padStart(2, "0")}</span>:<span class="min">${String(date.getMinutes()).padStart(2, "0")}</span>:<span class="sec">${String(date.getSeconds()).padStart(2, "0")}</span> <span class="am-pm">${preriod}</span></p>`;
  big_timer.innerHTML = timeString;
}, 1000);

// Functions
async function getWeather(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  try {
    // Weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`,
    );
    const weather = await weatherRes.json();
    // Reverse Geocoding (City Name)
    const locationRes = await fetch(
      `https://geocode.maps.co/reverse?lat=${lat}&lon=${lon}`,
    );
    const location = await locationRes.json();
    city.textContent = `${location.address.city || location.address.town || location.address.village}, ${location.address.country}`;
    temperature.textContent = `${Math.round(weather.current.temperature_2m)}°`;

    humidity.textContent = `${weather.current.relative_humidity_2m}%`;

    wind.textContent = `${Math.round(weather.current.wind_speed_10m)} km/h`;

    feelsLike.textContent = `${Math.round(weather.current.apparent_temperature)}°`;

    condition.textContent = getWeatherDescription(weather.current.weather_code);

    changeIcon(weather.current.weather_code);
  } catch (err) {
    console.log(err);
  }
}
function showError() {
  city.textContent = "Location unavailable";
}
function getWeatherDescription(code) {
  const weatherCodes = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Fog",
    51: "Drizzle",
    53: "Drizzle",
    55: "Drizzle",
    61: "Rain",
    63: "Rain",
    65: "Heavy Rain",
    71: "Snow",
    73: "Snow",
    75: "Snow",
    95: "Thunderstorm",
  };
  return weatherCodes[code] || "Unknown";
}
const greet_now = (greet) => {
  let date = new Date();
  let hours = date.getHours();
  if (hours >= 5 && hours < 12) {
    greet.innerHTML = "Good Morning";
    greet2.innerHTML = "Good Morning";
  } else if (hours >= 12 && hours < 5) {
    greet.innerHTML = "Good Afternoon";
    greet2.innerHTML = "Good Afternoon";
  } else if (hours >= 17 && hours < 21) {
    greet.innerHTML = "Good Evening";
    greet2.innerHTML = "Good Evening";
  } else {
    greet.innerHTML = "Good Night";
    greet2.innerHTML = "Good Night";
  }
};
const generateDay = () => {
  date.forEach((d) => {
    let date_date = new Date();
    let day = date_date.toLocaleDateString("en-US", { weekday: "long" });
    let month = date_date.toLocaleDateString("en-US", { month: "long" });
    let dateNumber = date_date.getDate();
    d.innerHTML = `${day}, ${month} ${dateNumber}`;
  });
};
const changeActiveStyle = (target, page) => {
  if (target[0]) {
    if (target[0] == active) return;
    active.classList.remove("active");
    active = target[0];
    active.classList.add("active");
  } else {
    if (target == active) return;
    active.classList.remove("active");
    active = target;
    active.classList.add("active");
  }
  // page Nav
  if (page == presentPage || !page) return;
  presentPage.classList.add("none");
  presentPage = page;
  presentPage.classList.remove("none");
};
const deleteTodo = (id) => {
  let todos = JSON.parse(localStorage.getItem("todos"));
  todos = todos.filter((elem) => elem.id != id);
  renderTodos(todos);
  localStorage.setItem("todos", JSON.stringify(todos));
};
const deleteGoal = (id) => {
  let goals = JSON.parse(localStorage.getItem("goals"));
  goals = goals.filter((elem) => elem.id != id);
  renderGoals(goals);
  localStorage.setItem("goals", JSON.stringify(goals));
};
const todoDone = (id) => {
  const todos = JSON.parse(localStorage.getItem("todos"));
  let todo = todos.find((elem) => elem.id == id);
  todo.isDone = !todo.isDone;
  renderTodos(todos);
  localStorage.setItem("todos", JSON.stringify(todos));
};
const renderTodos = (todos) => {
  list_tasks.innerHTML = ``;
  todos.forEach((elem) => {
    list_tasks.innerHTML += `<li class="task flex items-center justify-between">
                        <div class="flex items-center">
                            ${
                              elem.isDone
                                ? `<i class="ri-checkbox-circle-line" onclick="todoDone(${elem.id})"></i>`
                                : `<i class="ri-checkbox-blank-circle-line" onclick="todoDone(${elem.id})"></i> `
                            }
                            <p class="tast-name ${elem.isDone ? `lineThough` : ``}">${elem.task}</p>
                        </div>

                        <div class="flex items-center">
                            <p class="pri ${elem.priority}">${elem.priority}</p>
                                <i class="ri-pencil-line"></i>
                            <i class="ri-delete-bin-7-line" onclick="deleteTodo(${elem.id})"></i>
                        </div>
                    </li>`;
  });
};
const renderGoals = (goals) => {
  goals_container.innerHTML = ``;
  goals.forEach((elem) => {
    goals_container.innerHTML += `<div class="goal-status">
                                <div class="flex">
                                    ${
                                      elem.isGoalDone
                                        ? `<i class="ri-checkbox-circle-line" onclick="goalDone(${elem.id})"></i>`
                                        : `<i class="ri-checkbox-blank-circle-line" onclick="goalDone(${elem.id})"></i>`
                                    }
                                    <p>${elem.goal}</p>
                                    <i onclick="deleteGoal(${elem.id})" class="ri-delete-bin-7-line"></i>
                                </div>
                                <div class="${elem.isGoalDone ? `width100` : `status-bar`}"></div>
                            </div>`;
  });
};
const goalDone = (id) => {
  let goals = JSON.parse(localStorage.getItem("goals"));
  let goal = goals.find((elem) => elem.id == id);
  goal.isGoalDone = !goal.isGoalDone;
  renderGoals(goals);
  localStorage.setItem("goals", JSON.stringify(goals));
};
const dailyPlanRender = (planner) => {
  daily_planner.innerHTML = ``;
  plannerTimes.forEach((elem) => {
    daily_planner.innerHTML += `<div class="add-plain-input">
                            <div class="daiy-time">${elem}</div>
                            <input type="text" onchange="changePlanner('${elem}',this.value)" value="${planner[elem] || ""}" placeholder="Add plain">
                        </div>`;
  });
};
const changePlanner = (time, value) => {
  let planner = JSON.parse(localStorage.getItem("planner")) || {};
  planner[time] = value;
  dailyPlanRender(planner);
  localStorage.setItem("planner", JSON.stringify(planner));
};
const changeQuote = () => {
  let index = Math.floor(Math.random() * quotes.length);
  quote.innerHTML = quotes[index].quote;
  author.innerHTML = `— ${quotes[index].author}`;
};
// Timer function
const updateDisplay = () => {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};
const updateProgress = () => {
  const progress = timeLeft / defaultTime;
  const offset = circumference * (1 - progress);
  circle.style.strokeDashoffset = offset;
};
const startTimer = (e) => {
  if (active_timer == e) return;
  active_timer.classList.remove("timer-active");
  active_timer = e;
  active_timer.classList.add("timer-active");
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
        updateProgress();
      } else {
        clearInterval(interval);
        isRunning = false;
        alert("🎉 Work Session Completed!");
      }
    }, 1000);
  }
};
const pauseTimer = (e) => {
  if (active_timer == e) return;
  active_timer.classList.remove("timer-active");
  active_timer = e;
  active_timer.classList.add("timer-active");
  clearInterval(interval);
  isRunning = false;
};

const resetTimer = (e) => {
  if (active_timer == e) return;
  active_timer.classList.remove("timer-active");
  active_timer = e;
  active_timer.classList.add("timer-active");
  clearInterval(interval);
  isRunning = false;
  timeLeft = defaultTime;
  session.textContent = "Work Session";
  updateDisplay();
  updateProgress();
};
// loops
back_btn.forEach((elem) => {
  elem.addEventListener("click", () => {
    changeActiveStyle(dashboard_btn, main_dash_board_display);
  });
});

// EventListeners
dashboard_btn.addEventListener("click", (e) => {
  changeActiveStyle(dashboard_btn, main_dash_board_display);
  tody_goal.innerHTML = goals[0].goal;
});
todo_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(todo_btn, todo_display);
    renderTodos(todos);
  });
});
daily_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(daily_btn, daily_planner_display);
    dailyPlanRender(planner);
  });
});
timer_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(timer_btn, pomodoro_display);
  });
});

goal_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(goal_btn, daily_goal_display);
    renderGoals(goals);
  });
});

motivation_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(motivation_btn, motivation_display);
  });
});
weather_btn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    changeActiveStyle(weather_btn, weather_display);
    navigator.geolocation.getCurrentPosition(getWeather, showError);
  });
});

todo_form.addEventListener("submit", (e) => {
  e.preventDefault();
  const [todo_task, priority] = e.target;
  if (!todo_task.value || !priority.value) return;
  const newtask = {
    task: todo_task.value,
    priority: priority.value,
    id: Date.now(),
    isDone: false,
  };
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.push(newtask);
  // render
  renderTodos(todos);
  localStorage.setItem("todos", JSON.stringify(todos));
  todo_form.reset();
});

list_tasks.addEventListener("click", (e) => {
  let edit = e.target;
  if (edit.classList.contains("ri-pencil-line")) {
    let parent = edit.closest(".task");
    let task_name = parent.getElementsByClassName(".task-name")[0];
    // task_name.innerHTML = `<input type="text"/> `
  }
});

daily_goal_form.addEventListener("submit", (e) => {
  e.preventDefault();
  const [goal] = e.target;
  if (!goal.value) return;
  const newgoal = {
    id: Date.now(),
    goal: goal.value,
    isGoalDone: false,
  };
  const goals = JSON.parse(localStorage.getItem("goals")) || [];
  console.log(newgoal);
  goals.push(newgoal);
  renderGoals(goals);
  localStorage.setItem("goals", JSON.stringify(goals));
});

change_quote.addEventListener("click", changeQuote);

// Timer Events
start.addEventListener("click", () => {
  startTimer(start);
});
pause.addEventListener("click", () => {
  pauseTimer(pause);
});
reset.addEventListener("click", () => {
  resetTimer(reset);
});
// Calls

generateDay();
greet_now(greet);
// startTime()
updateDisplay();
updateProgress();

// console.log(date.getTime())
