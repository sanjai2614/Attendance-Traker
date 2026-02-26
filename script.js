let now = new Date()

let myChart;

let today =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, '0') + "-" +
    String(now.getDate()).padStart(2, '0');

    console.log(today)


document.getElementById("date").value = today;

function saveDate() {

    let date = document.getElementById("date").value;
    let start = document.getElementById("startTime").value;
    let end = document.getElementById("endTime").value;

    if (!start || !end) {
        alert("Set the start and end time");
        return;
    }

    let data = JSON.parse(localStorage.getItem("attendance")) || [];

    let alreadyExists = data.find(d => d.date === date);
    if (alreadyExists) {
        alert("Today already marked");
        return;
    }

    let startTime = new Date(`${date}T${start}`);
    let endTime = new Date(`${date}T${end}`);

    let diff = (endTime - startTime) / (1000 * 60 * 60);

    if (diff <= 0) {
        alert("Enter valid time");
        return;
    }

    document.getElementById("result").textContent =
        `Today Work ${diff.toFixed(2)} hours`;

    data.push({ date, hours: diff });

    localStorage.setItem("attendance", JSON.stringify(data));

    generateCalendar();
    updateStats()
    loadChart()       
}


function generateCalendar() {
    let calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    let now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth();

    let firstDay = new Date(year, month, 1).getDay();
    let totalDays = new Date(year, month + 1, 0).getDate();

    let data = JSON.parse(localStorage.getItem("attendance")) || [];

    for (let i = 0; i < firstDay; i++) {
        calendar.innerHTML += `<div class="empty"></div>`;
    }

    for (let day = 1; day <= totalDays; day++) {

        let d = new Date(year, month, day)

        let dateStr =
            d.getFullYear() + "-" +
            String(d.getMonth() + 1).padStart(2, '0') + "-" +
            String(d.getDate()).padStart(2, '0');

        let isMarked = data.some(d => d.date === dateStr);

        calendar.innerHTML += `
            <div class="day ${isMarked ? "active" : ""}">
                ${day} ${isMarked ? "✔" : ""}
            </div>
        `;
    }
}

function updateStats() {
    let data = JSON.parse(localStorage.getItem("attendance")) || []

    let totalDays = data.length

    let totalHours = data.reduce((sum, item) => {
        return sum + item.hours
    }, 0)

    document.getElementById("totalDays").textContent = `Total Days: ${totalDays}`
    document.getElementById("totalHours").textContent = `Total Hours: ${totalHours.toFixed(2)} hrs`


}

function loadChart() {

    let data = JSON.parse(localStorage.getItem("attendance")) || [];

    let labels = data.map(item => item.date);
    let hours = data.map(item => item.hours);

    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(document.getElementById("myChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Hours Worked",
                data: hours
            }]
        }
    });
}

generateCalendar();
updateStats()
loadChart()

