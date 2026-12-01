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
// FUNCTION:
// Displays a preview of the image file Jordan selects.
function previewPhoto() {
  let fileInput = document.getElementById("photoInput");
  let previewContainer = document.getElementById("photoPreviewContainer");
  let previewImage = document.getElementById("photoPreview");

  // CONDITIONAL:
  // Check if a file was actually chosen.
  if (fileInput.files && fileInput.files[0]) {
    // Creates a temporary browser URL so the selected image can be displayed.
    previewImage.src = URL.createObjectURL(fileInput.files[0]);
    previewContainer.style.display = "block";
  } else {
    previewContainer.style.display = "none";
  }
}

// FUNCTION:
// Generates a diligent step-by-step checklist based on Jordan's problem or photo.
function generateStepGuide() {
  let subject = document.getElementById("subjectSelect").value;
  let problemText = document.getElementById("problemInput").value.trim();
  let fileInput = document.getElementById("photoInput");
  let hasPhoto = fileInput.files && fileInput.files.length > 0;
  let outputBox = document.getElementById("stepGuideOutput");

  // CONDITIONAL:
  // Require either typed text or a selected photo.
  if (problemText === "" && !hasPhoto) {
    alert("Please type a problem or upload a photo of your work first!");
    return;
  }

  // ARRAY:
  // Choose diligent steps based on the selected subject.
  let steps = [];
  if (subject === "math") {
    steps = [
      "Step 1: Read the problem carefully and highlight all given numbers and units.",
      "Step 2: Identify exactly what the question is asking you to solve for.",
      "Step 3: Write down the formula or operation needed before plugging in numbers.",
      "Step 4: Solve one line at a time, showing every calculation clearly.",
      "Step 5: Double-check your final answer by plugging it back into the original problem."
    ];
  } else if (subject === "reading") {
    steps = [
      "Step 1: Read the question first so you know what details to look for.",
      "Step 2: Skim the passage and underline key evidence or main ideas.",
      "Step 3: Eliminate answer choices that contradict the text.",
      "Step 4: Write your response in a complete sentence using evidence from the passage.",
      "Step 5: Re-read your answer to make sure it directly answers every part of the prompt."
    ];
  } else if (subject === "science") {
    steps = [
      "Step 1: Identify the key vocabulary terms, variables, or concepts in the question.",
      "Step 2: Review any data, diagrams, or observations provided in your work.",
      "Step 3: Connect the cause-and-effect relationship using your class notes.",
      "Step 4: Draft a clear explanation backed by evidence or data.",
      "Step 5: Check that your units, labels, and scientific terms are accurate."
    ];
  } else {
    steps = [
      "Step 1: Break the prompt into smaller questions so you don't miss any requirement.",
      "Step 2: Brainstorm 2–3 main points and supporting examples in bullet form.",
      "Step 3: Write a clear topic sentence answering the prompt directly.",
      "Step 4: Expand each bullet point into complete, well-connected sentences.",
      "Step 5: Proofread aloud for spelling, punctuation, and clarity before submitting."
    ];
  }

  // Build the heading showing what Jordan submitted.
  let topicTitle = problemText !== "" ? '"' + problemText + '"' : "Uploaded Photo Assignment";
  let html = "<h3>Diligent Breakdown for: " + topicTitle + "</h3>";
  html += '<ul class="step-checklist">';

  // LOOP:
  // Create a checkable list item for every step.
  for (let i = 0; i < steps.length; i++) {
    html +=
      '<li>' +
        '<label><input type="checkbox"> ' + steps[i] + '</label>' +
      '</li>';
  }

  html += "</ul>";

  // OUTPUT:
  // Show the generated guide on the page.
  outputBox.innerHTML = html;
  outputBox.style.display = "block";
}
// VARIABLES:
// Stores remaining seconds (300 seconds = 5 minutes), the interval ID, and completed check-ins.
let secondsLeft = 300;
let timerInterval = null;
let completedCheckIns = 0;

// FUNCTION:
// Updates the MM:SS clock text on the webpage.
function updateTimerDisplay() {
  let minutes = Math.floor(secondsLeft / 60);
  let seconds = secondsLeft % 60;

  // Add a leading zero when numbers are under 10 (e.g., 05:09).
  let formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
  let formattedSeconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("timerDisplay").textContent =
    formattedMinutes + ":" + formattedSeconds;
}

// FUNCTION:
// Starts counting down every 1 second (1000 milliseconds).
function startTimer() {
  // Prevent starting multiple timers at the same time.
  if (timerInterval !== null) {
    return;
  }

  document.getElementById("checkInBox").style.display = "none";

  timerInterval = setInterval(function() {
    secondsLeft--;
    updateTimerDisplay();

    // CONDITIONAL:
    // When the countdown reaches 0, stop the timer and ask Jordan for a progress check-in.
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      completedCheckIns++;
      document.getElementById("checkInCount").textContent =
        "Completed 5-minute check-ins: " + completedCheckIns;
      document.getElementById("checkInBox").style.display = "block";
    }
  }, 1000);
}

// FUNCTION:
// Pauses the countdown without resetting the remaining time.
function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

// FUNCTION:
// Resets the timer back to 5 minutes (300 seconds).
function resetTimer() {
  pauseTimer();
  secondsLeft = 300;
  updateTimerDisplay();
  document.getElementById("checkInBox").style.display = "none";
}

// FUNCTION:
// Sets the timer to 5 seconds so you can test the check-in prompt quickly.
function startDemoTimer() {
  pauseTimer();
  secondsLeft = 5;
  updateTimerDisplay();
  startTimer();
}

// FUNCTION:
// Resets to a fresh 5-minute interval if Jordan is still working.
function continueWork() {
  secondsLeft = 300;
  updateTimerDisplay();
  startTimer();
}

// FUNCTION:
// Celebrates completion and resets the timer when Jordan finishes.
function finishWork() {
  resetTimer();
  alert("Great job, Jordan! You stayed focused and completed your work!");
}