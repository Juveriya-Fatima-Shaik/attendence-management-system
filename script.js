let students = [];

function addStudent() {
    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter a student name.");
        return;
    }

    students.push({
        name: name,
        status: "Not Marked"
    });

    document.getElementById("studentName").value = "";
    displayStudents();
}

function displayStudents() {
    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach((student, index) => {

        let statusClass = "";

        if (student.status === "Present") {
            statusClass = "present";
        } else if (student.status === "Absent") {
            statusClass = "absent";
        }

        studentList.innerHTML += `
            <div class="student-card">
                <div>
                    <h3>${student.name}</h3>
                    <span class="status ${statusClass}">
                        ${student.status}
                    </span>
                </div>

                <div class="actions">
                    <button onclick="markAttendance(${index}, 'Present')">
                        Present
                    </button>

                    <button onclick="markAttendance(${index}, 'Absent')">
                        Absent
                    </button>

                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </div>
            </div>
        `;
    });
}

function markAttendance(index, status) {
    students[index].status = status;
    displayStudents();
}

function markAllPresent() {
    students.forEach(student => {
        student.status = "Present";
    });

    displayStudents();
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}