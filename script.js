// Wait for the HTML document to fully load
document.addEventListener('DOMContentLoaded', () => {
  // Step 1: Select DOM Elements
  const addButton = document.getElementById('add-task');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Step 2: Define the addTask Function
  function addTask() {
    // Get and trim the task input value
    const taskText = taskInput.value.trim();

    // Step 3: Validate input
    if (taskText === "") {
      alert("Please enter a task before adding!");
      return;
    }

    // Step 4: Create a new list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Step 5: Create the Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = "Remove";
    removeButton.className = 'remove-btn';

    // Step 6: Define the remove button behavior
    removeButton.onclick = function() {
      taskList.removeChild(li);
    };

    // Step 7: Append the remove button and list item to the list
    li.appendChild(removeButton);
    taskList.appendChild(li);

    // Step 8: Clear the input field
    taskInput.value = "";
  }

  // Step 9: Add Event Listeners
  addButton.addEventListener('click', addTask);

  // Allow pressing Enter to add a task
  taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Optionally call addTask when page loads (can be removed if not needed)
  // addTask();
});
