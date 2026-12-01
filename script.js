// ARRAY:
// Stores all assignment objects added by Jordan.
let assignments = [];

// FUNCTION:
// Runs when Jordan clicks the "Add Task" button.
function addAssignment() {
  // VARIABLES:
  // Get the input box and difficulty dropdown from the HTML.
  let inputElement = document.getElementById("assignmentInput");
  let difficultyElement = document.getElementById("difficultySelect");

  let taskName = inputElement.value.trim();
  let difficultyValue = Number(difficultyElement.value);
  let difficultyLabel = difficultyElement.options[difficultyElement.selectedIndex].text;

  // CONDITIONAL:
  // Prevent adding an empty assignment.
  if (taskName === "") {
    alert("Please enter an assignment name first!");
    return;
  }

  // Add the new assignment object to the array.
  assignments.push({
    name: taskName,
    difficulty: difficultyValue,
    label: difficultyLabel,
    completed: false
  });

  // Sort the array from easiest (1) to hardest (3).
  assignments.sort(function(a, b) {
    return a.difficulty - b.difficulty;
  });

  // Clear the input box and update the screen.
  inputElement.value = "";
  displayAssignments();
}

// FUNCTION:
// Displays the sorted assignments inside the HTML list.
function displayAssignments() {
  let listElement = document.getElementById("assignmentList");
  listElement.innerHTML = "";

  // LOOP:
  // Go through each assignment in the sorted array and build a list item.
  for (let i = 0; i < assignments.length; i++) {
    let item = assignments[i];

    let li = document.createElement("li");
    li.className = "task-item" + (item.completed ? " completed" : "");

    li.innerHTML =
      '<div>' +
        '<input type="checkbox" ' + (item.completed ? "checked" : "") + ' onchange="toggleAssignment(' + i + ')"> ' +
        '<span class="task-name">' + item.name + '</span>' +
        '<span class="badge">' + item.label + '</span>' +
      '</div>';

    listElement.appendChild(li);
  }
}

// FUNCTION:
// Marks an assignment complete or incomplete when its checkbox is clicked.
function toggleAssignment(index) {
  assignments[index].completed = !assignments[index].completed;
  displayAssignments();
}