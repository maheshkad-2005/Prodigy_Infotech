let startTime;
let elapsedTime = 0;
let timerInterval;
let laps = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');
const circle = document.querySelector('.progress-ring__circle');
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");
    let formattedHH = hh.toString().padStart(2, "0");

    return `${formattedHH}:${formattedMM}:${formattedSS}.${formattedMS}`;
}

function print(txt) {
    display.innerHTML = txt;
}

function setProgress(percent) {
    const offset = circumference - (percent / 100 * circumference);
    circle.style.strokeDashoffset = offset;
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));

        // Progress ring animation (resets every minute)
        let seconds = (elapsedTime / 1000) % 60;
        setProgress((seconds / 60) * 100);
    }, 10);

    showButton("PAUSE");
    resetBtn.disabled = false;
    lapBtn.disabled = false;
}

function pause() {
    clearInterval(timerInterval);
    showButton("START");
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00.00");
    elapsedTime = 0;
    laps = [];
    lapsList.innerHTML = "";
    showButton("START");
    resetBtn.disabled = true;
    lapBtn.disabled = true;
    setProgress(0);
}

function lap() {
    laps.push(elapsedTime);
    const lapItem = document.createElement('li');
    lapItem.classList.add('lap-item');

    const lapNumber = laps.length;
    const lapTime = laps.length > 1 ? elapsedTime - laps[laps.length - 2] : elapsedTime;

    lapItem.innerHTML = `
        <span>#${lapNumber.toString().padStart(2, '0')}</span>
        <span>${timeToString(lapTime)}</span>
        <span>${timeToString(elapsedTime)}</span>
    `;

    lapsList.prepend(lapItem);
}

function showButton(buttonKey) {
    if (buttonKey === "PAUSE") {
        startBtn.style.display = "none";
        pauseBtn.style.display = "block";
    } else {
        startBtn.style.display = "block";
        pauseBtn.style.display = "none";
    }
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
