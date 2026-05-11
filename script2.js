// Subjects Data
const subjects = [
  {
    code: "CS101",
    name: "Programming Fundamentals",
    present: 45,
    absent: 5
  },

  {
    code: "CS202",
    name: "Object Oriented Programming",
    present: 40,
    absent: 10
  },

  {
    code: "CS303",
    name: "Database Systems",
    present: 42,
    absent: 8
  },

  {
    code: "CS404",
    name: "Computer Networks",
    present: 38,
    absent: 12
  },

  {
    code: "CS505",
    name: "Artificial Intelligence",
    present: 47,
    absent: 3
  },

  {
    code: "CS606",
    name: "Software Engineering",
    present: 41,
    absent: 9
  }
];

// Table
const table = document.getElementById("subjectsTable");

// ==========================
// UPDATE CARDS
// ==========================

function updateCards() {

  const totalSubjects = subjects.length;

  const totalPresent = subjects.reduce(
    (sum, s) => sum + s.present,
    0
  );

  const totalAbsent = subjects.reduce(
    (sum, s) => sum + s.absent,
    0
  );

  document.getElementById("totalSubjects").textContent =
    totalSubjects;

  document.getElementById("totalPresent").textContent =
    totalPresent;

  document.getElementById("totalAbsent").textContent =
    totalAbsent;
}

// ==========================
// RENDER TABLE
// ==========================

function renderTable() {

  // حذف الصفوف القديمة
  table.innerHTML = `
  
    <tr>
      <th>Code</th>
      <th>Subject Name</th>
      <th>Present</th>
      <th>Absent</th>
      <th>Actions</th>
    </tr>
  `;

  subjects.forEach((subject, index) => {

    const row = table.insertRow();

    row.insertCell(0).textContent = subject.code;

    row.insertCell(1).textContent = subject.name;

    // Present
    const presentCell = row.insertCell(2);

    presentCell.textContent = subject.present;

    presentCell.className = "green";

    // Absent
    const absentCell = row.insertCell(3);

    absentCell.textContent = subject.absent;

    absentCell.className = "red";

    // Actions
    const actions = row.insertCell(4);

    actions.className = "actions";

    actions.innerHTML = `
    
      <button class="edit-btn"
        onclick="editRow(${index})">
        Edit
      </button>

      <button class="delete-btn"
        onclick="deleteRow(${index})">
        Delete
      </button>
    `;
  });
}

// ==========================
// BAR CHART
// ==========================

const barChart = new Chart(
  document.getElementById("attendanceChart"),
  {

    type: "bar",

    data: {

      labels: subjects.map(s => s.name),

      datasets: [

        {
          label: "Present",

          data: subjects.map(s => s.present),

          backgroundColor: "#22c55e"
        },

        {
          label: "Absent",

          data: subjects.map(s => s.absent),

          backgroundColor: "#ef4444"
        }
      ]
    },

    options: {

      responsive: true,

      plugins: {

        legend: {
          labels: {
            color: "white"
          }
        }
      },

      scales: {

        x: {
          ticks: {
            color: "white"
          }
        },

        y: {
          ticks: {
            color: "white"
          }
        }
      }
    }
  }
);

// ==========================
// PIE CHART
// ==========================

const pieChart = new Chart(
  document.getElementById("pieChart"),
  {

    type: "pie",

    data: {

      labels: ["Present", "Absent"],

      datasets: [

        {
          data: [0, 0],

          backgroundColor: [
            "#22c55e",
            "#ef4444"
          ],

          borderWidth: 2
        }
      ]
    },

    options: {

      responsive: true,

      plugins: {

        legend: {

          position: "bottom",

          labels: {
            color: "white"
          }
        }
      }
    }
  }
);

// ==========================
// UPDATE CHARTS
// ==========================

function updateCharts() {

  // Bar Chart
  barChart.data.labels =
    subjects.map(s => s.name);

  barChart.data.datasets[0].data =
    subjects.map(s => s.present);

  barChart.data.datasets[1].data =
    subjects.map(s => s.absent);

  barChart.update();

  // Pie Chart totals
  const totalPresent = subjects.reduce(
    (sum, s) => sum + s.present,
    0
  );

  const totalAbsent = subjects.reduce(
    (sum, s) => sum + s.absent,
    0
  );

  pieChart.data.datasets[0].data = [
    totalPresent,
    totalAbsent
  ];

  pieChart.update();
}

// ==========================
// DELETE
// ==========================

function deleteRow(index) {

  subjects.splice(index, 1);

  renderTable();

  updateCards();

  updateCharts();
}

// ==========================
// EDIT
// ==========================

function editRow(index) {

  const newPresent = prompt(
    "Enter Present Students:",
    subjects[index].present
  );

  const newAbsent = prompt(
    "Enter Absent Students:",
    subjects[index].absent
  );

  if (
    newPresent !== null &&
    newAbsent !== null
  ) {

    subjects[index].present =
      parseInt(newPresent);

    subjects[index].absent =
      parseInt(newAbsent);

    renderTable();

    updateCards();

    updateCharts();
  }
}

// ==========================
// SEARCH
// ==========================

document
  .getElementById("searchInput")
  .addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const rows =
      table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

      const subjectName =
        rows[i].cells[1]
        .textContent.toLowerCase();

      rows[i].style.display =
        subjectName.includes(value)
          ? ""
          : "none";
    }
  });

// ==========================
// INITIAL LOAD
// ==========================

renderTable();

updateCards();

updateCharts();