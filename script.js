// Array of enrollment objects
const enrollments = [
  { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
  { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

const selectedCourse = "JavaScript";

const departmentSelect = document.getElementById("department");
const recordsList = document.getElementById("studentRecords");

function updateDisplay() {
  const selectedDepartment = departmentSelect.value;

  // filter(): get records for the selected department
  const departmentStudents = selectedDepartment === "All"
    ? enrollments
    : enrollments.filter(student =>
        student.department === selectedDepartment
      );

  // Display the filtered student records
  recordsList.innerHTML = "";

  departmentStudents.forEach(student => {
    const item = document.createElement("li");
    item.textContent =
      `${student.studentName} — Roll No: ${student.rollNumber}, ` +
      `Course: ${student.courseName}, Department: ${student.department}, ` +
      `Status: ${student.status}`;
    recordsList.appendChild(item);
  });

  // map(): get the student names
  const studentNames = departmentStudents.map(student =>
    student.studentName
  );

  document.getElementById("studentNames").textContent =
    studentNames.join(", ") || "None";

  // Show courses available in the selected department
  const availableCourses = [
    ...new Set(departmentStudents.map(student => student.courseName))
  ];

  document.getElementById("availableCourses").textContent =
    availableCourses.join(", ") || "None";

  // filter() and map(): get students listed in JavaScript
  const courseStudents = departmentStudents.filter(student =>
    student.courseName === selectedCourse
  );

  const courseStudentNames = courseStudents.map(student =>
    student.studentName
  );

  document.getElementById("courseStudents").textContent =
    courseStudentNames.join(", ") || "None";

  // reduce(): count enrolled students in JavaScript
  const totalEnrolled = courseStudents.reduce((count, student) => {
    return count + (student.status === "Enrolled" ? 1 : 0);
  }, 0);

  document.getElementById("enrollmentCount").textContent = totalEnrolled;
}

departmentSelect.addEventListener("change", updateDisplay);
updateDisplay();