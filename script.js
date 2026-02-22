let timeLeft = 1500;
let timerInterval;
let sessionCount = localStorage.getItem("sessions") || 0;

document.getElementById("sessionCount").innerText = sessionCount;

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Study session completed!");
            sessionCount++;
            localStorage.setItem("sessions", sessionCount);
            document.getElementById("sessionCount").innerText = sessionCount;
            resetTimer();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 1500;
    updateDisplay();
}

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    document.getElementById("time").innerText =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;
    if (taskText === "") return;

    let li = document.createElement("li");
    li.textContent = taskText;
    li.onclick = () => li.remove();

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
}