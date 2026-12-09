
// ======================================
// 2027 PREMIUM CALENDAR APP
// 12 CUSTOM JPG BACKGROUND PHOTOS
// ======================================

const YEAR = 2027;

const monthNames = [
  "January","February","March","April",
  "May","June","July","August",
  "September","October","November","December"
];

const tamilMonths = [
  "ஜனவரி","பிப்ரவரி","மார்ச்","ஏப்ரல்",
  "மே","ஜூன்","ஜூலை","ஆகஸ்ட்",
  "செப்டம்பர்","அக்டோபர்","நவம்பர்","டிசம்பர்"
];

const weekdaysEn = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const weekdaysTa = ["ஞா","தி","செ","பு","வி","வெ","ச"];

const quotes = [
  "Make every day meaningful.",
  "Small moments make a beautiful life.",
  "A fresh page, a fresh possibility.",
  "Let your days bloom."
];

// ======================================
// YOUR 12 JPG BACKGROUND PHOTOS
// Upload photos inside the images folder.
// Keep these exact filenames.
// ======================================

const photos = [
  "images/january.jpg",
  "images/february.jpg",
  "images/march.jpg",
  "images/april.jpg",
  "images/may.jpg",
  "images/june.jpg",
  "images/july.jpg",
  "images/august.jpg",
  "images/september.jpg",
  "images/october.jpg",
  "images/november.jpg",
  "images/december.jpg"
];

// ======================================
// TAMIL FESTIVALS - 2027
// Verify lunar dates with local panchangam.
// ======================================

const festivals = {
  "2027-01-01":"New Year's Day",
  "2027-01-14":"போகி / Bhogi",
  "2027-01-15":"தைப் பொங்கல் / Thai Pongal",
  "2027-01-16":"மாட்டுப் பொங்கல் / Mattu Pongal",
  "2027-01-17":"காணும் பொங்கல் / Kaanum Pongal",
  "2027-01-26":"குடியரசு தினம் / Republic Day",
  "2027-03-06":"மகா சிவராத்திரி* / Maha Shivaratri*",
  "2027-03-10":"ரம்ஜான்* / Eid al-Fitr*",
  "2027-03-22":"ஹோலி* / Holi*",
  "2027-04-14":"தமிழ்ப் புத்தாண்டு / Tamil New Year",
  "2027-04-15":"Good Friday",
  "2027-05-17":"பக்ரீத்* / Eid al-Adha*",
  "2027-08-15":"சுதந்திர தினம் / Independence Day",
  "2027-08-25":"கிருஷ்ண ஜெயந்தி* / Krishna Jayanthi*",
  "2027-09-04":"விநாயகர் சதுர்த்தி* / Vinayagar Chaturthi*",
  "2027-10-02":"காந்தி ஜெயந்தி / Gandhi Jayanti",
  "2027-10-08":"ஆயுத பூஜை* / Ayudha Pooja*",
  "2027-10-09":"விஜயதசமி* / Vijayadashami*",
  "2027-10-29":"தீபாவளி* / Deepavali*",
  "2027-12-25":"கிறிஸ்துமஸ் / Christmas"
};

// ======================================
// APP DATA
// ======================================

let month = 0;
let selectedDate = "2027-01-01";
let language = "en";

let store = {
  notes:{},
  events:[]
};

try {
  const saved = JSON.parse(
    localStorage.getItem("premiumCalendar2027")
  );

  if(saved && typeof saved === "object") {
    store.notes = saved.notes || {};
    store.events = Array.isArray(saved.events)
      ? saved.events : [];
  }
} catch(error) {
  console.warn("Saved data could not be read.");
}

const $ = id => document.getElementById(id);

const pad = n => String(n).padStart(2,"0");

function keyFor(y,m,d) {
  return `${y}-${pad(m+1)}-${pad(d)}`;
}

function isTamil() {
  return language === "ta";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[c]);
}

function prettyDate(key) {
  const [y,m,d] = key.split("-").map(Number);

  return `${d} ${
    isTamil()
      ? tamilMonths[m-1]
      : monthNames[m-1]
  } ${y}`;
}

function saveStore() {
  localStorage.setItem(
    "premiumCalendar2027",
    JSON.stringify(store)
  );
}

// ======================================
// RENDER CALENDAR
// ======================================

function render() {

  const firstDay = new Date(YEAR,month,1).getDay();

  const totalDays = new Date(
    YEAR,month+1,0
  ).getDate();

  // MONTH BACKGROUND PHOTO

  const photoPath = photos[month];

  $("hero").style.backgroundImage =
    `url("${photoPath}")`;

  $("heroMonth").textContent =
    isTamil() ? tamilMonths[month] : monthNames[month];

  $("heroEyebrow").textContent =
    isTamil()
      ? "உங்கள் ஆண்டை அழகாகத் திட்டமிடுங்கள்"
      : "YOUR YEAR, BEAUTIFULLY ORGANIZED";

  $("heroQuote").textContent =
    quotes[month % quotes.length];

  $("monthTitle").textContent =
    `${isTamil()?tamilMonths[month]:monthNames[month]} ${YEAR}`;

  $("monthCount").textContent =
    `${totalDays} ${isTamil()?"நாட்கள்":"DAYS"}`;

  $("monthLabel").textContent =
    isTamil() ? "மாதக் காட்சி" : "MONTH VIEW";

  $("weekdays").innerHTML =
    (isTamil()?weekdaysTa:weekdaysEn)
      .map(day=>`<div>${day}</div>`)
      .join("");

  // ACTUAL TODAY DATE

  const now = new Date();

  const todayKey =
    keyFor(now.getFullYear(),now.getMonth(),now.getDate());

  $("todayChip").textContent =
    `${isTamil()?"இன்று":"TODAY"} · ${
      now.toLocaleDateString(
        isTamil()?"ta-IN":"en-IN",
        {day:"numeric",month:"short",year:"numeric"}
      )
    }`;

  $("goToday").textContent =
    isTamil()?"இன்று":"Today";

  $("legendToday").textContent =
    isTamil()?"இன்று":"Today";

  $("legendFestival").textContent =
    isTamil()?"திருநாள்":"Festival";

  $("legendMarked").textContent =
    isTamil()?"முக்கிய நாள்":"Marked date";

  // CALENDAR DATE CELLS

  let cells = "";

  for(let i=0;i<firstDay;i++) {
    cells += `<button class="day empty" tabindex="-1"></button>`;
  }

  for(let d=1;d<=totalDays;d++) {

    const key = keyFor(YEAR,month,d);

    const events = store.events.filter(
      event => event.date === key
    );

    const festival = festivals[key];

    const classes = [
      "day",
      key===todayKey ? "today":"",
      key===selectedDate ? "selected":"",
      festival ? "has-festival":"",
      events.length ? "has-event":""
    ].filter(Boolean).join(" ");

    const subtitle = festival
      ? festival.split("/")[0].trim()
      : events.length
        ? events[0].title
        : "";

    cells += `
      <button
        class="${classes}"
        data-date="${key}"
        aria-label="${key}">
        <span class="num">${d}</span>
        <span class="sub">${escapeHTML(subtitle)}</span>
      </button>
    `;
  }

  const trailing =
    (7-(firstDay+totalDays)%7)%7;

  for(let i=0;i<trailing;i++) {
    cells += `<button class="day empty" tabindex="-1"></button>`;
  }

  $("daysGrid").innerHTML = cells;

  $("daysGrid")
    .querySelectorAll("[data-date]")
    .forEach(button => {
      button.addEventListener("click",()=>{
        selectedDate = button.dataset.date;
        render();
      });
    });

  renderSelected();
  renderUpcoming();
  renderFestivals();
}

// ======================================
// SELECTED DATE AND PERSONAL NOTES
// ======================================

function renderSelected() {

  $("selectedDate").textContent =
    prettyDate(selectedDate);

  const festival = festivals[selectedDate];

  $("selectedInfo").textContent =
    festival || (
      isTamil()
        ? "இந்த தேதிக்கான குறிப்பைச் சேர்க்கலாம்."
        : "Add a note or reminder for this date."
    );

  $("noteInput").value =
    store.notes[selectedDate] || "";

  $("noteLabel").textContent =
    isTamil()?"தனிப்பட்ட குறிப்பு":"Personal Note";

  $("noteInput").placeholder =
    isTamil()
      ? "நினைவில் வைக்க வேண்டியது..."
      : "Write something to remember...";

  $("eventTitle").placeholder =
    isTamil()
      ? "பிறந்தநாள் / முக்கிய நிகழ்வு பெயர்"
      : "Birthday / Important Event Name";

  $("savedEvents").innerHTML = "";

  const events = store.events.filter(
    event => event.date === selectedDate
  );

  events.forEach(event => {

    const row = document.createElement("div");
    row.className = "event-pill";

    const span = document.createElement("span");

    span.textContent =
      `${event.type==="birthday"?"🎂":"★"} ${event.title}`;

    const del = document.createElement("button");

    del.className = "delete-btn";
    del.textContent = "✕";
    del.title = "Delete reminder";

    del.onclick = () => {

      store.events = store.events.filter(
        item => item.id !== event.id
      );

      saveStore();
      render();
    };

    row.append(span,del);

    $("savedEvents").append(row);
  });

  $("saveNote").textContent =
    isTamil()?"குறிப்பைச் சேமி":"Save Note";

  $("addEvent").textContent =
    isTamil()?"நினைவூட்டல் சேர்":"Add Reminder";
}

// ======================================
// UPCOMING REMINDERS
// ======================================

function renderUpcoming() {

  const today = new Date();

  const todayKey = keyFor(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const upcoming = store.events
    .filter(event => event.date >= todayKey)
    .sort((a,b)=>a.date.localeCompare(b.date))
    .slice(0,5);

  $("upcomingList").innerHTML = "";

  if(!upcoming.length) {

    $("upcomingList").innerHTML = `
      <div class="selected-info">
        ${isTamil()
          ?"இன்னும் நினைவூட்டல்கள் இல்லை."
          :"No upcoming reminders yet."}
      </div>
    `;

    return;
  }

  upcoming.forEach(event => {

    const [y,m,d] = event.date.split("-").map(Number);

    const item = document.createElement("div");
    item.className = "upcoming-item";

    const badge = document.createElement("div");
    badge.className = "date-badge";

    badge.innerHTML =
      `${pad(d)}<br>${monthNames[m-1].slice(0,3).toUpperCase()}`;

    const text = document.createElement("div");
    text.className = "item-text";

    const title = document.createElement("b");
    title.textContent =
      `${event.type==="birthday"?"🎂":"★"} ${event.title}`;

    const date = document.createElement("small");
    date.textContent = event.date;

    text.append(title,date);
    item.append(badge,text);

    item.style.cursor = "pointer";

    item.onclick = () => {
      month = m-1;
      selectedDate = event.date;
      render();
      window.scrollTo({top:0,behavior:"smooth"});
    };

    $("upcomingList").append(item);
  });
}

// ======================================
// MONTHLY FESTIVALS
// ======================================

function renderFestivals() {

  const entries = Object.entries(festivals)
    .filter(([date]) =>
      date.startsWith("2027-") &&
      Number(date.slice(5,7)) === month+1
    )
    .sort();

  $("festivalList").innerHTML = "";

  if(!entries.length) {

    $("festivalList").innerHTML = `
      <div class="selected-info">
        ${isTamil()
          ?"இந்த மாதத்தில் பட்டியலிடப்பட்ட திருநாள் இல்லை."
          :"No listed festivals this month."}
      </div>
    `;

    return;
  }

  entries.forEach(([date,name]) => {

    const item = document.createElement("div");
    item.className = "festival-item";

    const badge = document.createElement("div");
    badge.className = "date-badge";

    badge.innerHTML =
      `${date.slice(8,10)}<br>${monthNames[month].slice(0,3).toUpperCase()}`;

    const text = document.createElement("div");
    text.className = "item-text";

    const title = document.createElement("b");
    title.textContent = name;

    const small = document.createElement("small");
    small.textContent = date;

    text.append(title,small);
    item.append(badge,text);

    $("festivalList").append(item);
  });

  $("festivalNote").textContent =
    isTamil()
      ? "* சந்திர நாட்காட்டி சார்ந்த தேதிகளை உள்ளூர் பஞ்சாங்கத்தில் சரிபார்க்கவும்."
      : "* Lunar festival dates may vary. Confirm with a local panchangam.";
}

// ======================================
// PREVIOUS / NEXT MONTH
// ======================================

$("prevMonth").onclick = () => {

  month = (month+11)%12;

  selectedDate = keyFor(YEAR,month,1);

  render();
};

$("nextMonth").onclick = () => {

  month = (month+1)%12;

  selectedDate = keyFor(YEAR,month,1);

  render();
};

// ======================================
// GO TO TODAY
// ======================================

$("goToday").onclick = () => {

  const now = new Date();

  if(now.getFullYear() === YEAR) {

    month = now.getMonth();

    selectedDate = keyFor(
      YEAR,month,now.getDate()
    );

  } else {

    month = 0;
    selectedDate = keyFor(YEAR,0,1);
  }

  render();
};

// ======================================
// SAVE PERSONAL NOTE
// ======================================

$("saveNote").onclick = () => {

  const value = $("noteInput").value.trim();

  if(value) {
    store.notes[selectedDate] = value;
  } else {
    delete store.notes[selectedDate];
  }

  saveStore();
  render();

  alert(
    isTamil()
      ? "குறிப்பு சேமிக்கப்பட்டது!"
      : "Note saved successfully!"
  );
};

// ======================================
// ADD BIRTHDAY / IMPORTANT REMINDER
// ======================================

$("addEvent").onclick = () => {

  const title = $("eventTitle").value.trim();

  if(!title) {

    alert(
      isTamil()
        ? "நிகழ்வின் பெயரை உள்ளிடவும்."
        : "Please enter an event name."
    );

    $("eventTitle").focus();
    return;
  }

  store.events.push({
    id:Date.now(),
    date:selectedDate,
    title:title,
    type:$("eventType").value
  });

  $("eventTitle").value = "";

  saveStore();
  render();

  alert(
    isTamil()
      ? "நினைவூட்டல் சேர்க்கப்பட்டது!"
      : "Reminder added successfully!"
  );
};

// ======================================
// TAMIL / ENGLISH LANGUAGE SWITCH
// ======================================

$("langBtn").onclick = () => {

  language = isTamil() ? "en" : "ta";

  $("langBtn").textContent =
    isTamil() ? "English" : "தமிழ்";

  render();
};

// ======================================
// PWA SERVICE WORKER
// ======================================

if("serviceWorker" in navigator &&
   location.protocol !== "file:") {

  window.addEventListener("load",() => {

    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => console.warn(error));

  });
}

// ======================================
// INSTALL APP BUTTON
// ======================================

let deferredPrompt = null;

window.addEventListener(
  "beforeinstallprompt",
  event => {

    event.preventDefault();

    deferredPrompt = event;

    $("installBtn").hidden = false;
  }
);

$("installBtn").onclick = async () => {

  if(!deferredPrompt) return;

  deferredPrompt.prompt();

  await deferredPrompt.userChoice;

  deferredPrompt = null;

  $("installBtn").hidden = true;
};

// ======================================
// START APPLICATION
// ======================================

render();
