// todo.js
// To-Do List with Local Storage persistence
document.addEventListener('DOMContentLoaded', () => {
  // Select DOM elements
  const addButton = document.getElementById('add-task');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // In-memory array to track tasks (keeps state in-sync with localStorage)
  let tasks = [];

  /**
   * Create a task <li> element + Remove button and append to DOM.
   * This separates DOM creation from storage logic so loadTasks can reuse it.
   * @param {string} taskText - text for the task
   */
  function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';

    // When clicked, remove the task from DOM and update storage
    removeButton.onclick = function () {
      // Remove li from the DOM
      taskList.removeChild(li);

      // Remove the first matching occurrence from tasks array
      const index = tasks.indexOf(taskText);
      if (index > -1) {
        tasks.splice(index, 1);
        // Save updated tasks array to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
      }
    };

    // Append the remove button to the list item and the item to the list
    li.appendChild(removeButton);
    taskList.appendChild(li);
  }

  /**
   * Add a task to the list and optionally save it to localStorage.
   * If called with a taskText argument, uses that; otherwise reads from the input.
   * @param {string} [taskTextArg] - optional task text passed in (used by loadTasks)
   * @param {boolean} [save=true] - whether to save to localStorage
   */
  function addTask(taskTextArg, save = true) {
    // Determine text: prefer argument, otherwise read from input
    const rawText = typeof taskTextArg === 'string' ? taskTextArg : taskInput.value;
    const taskText = rawText.trim();

    // Validate input
    if (taskText === '') {
      alert('Please enter a task before adding!');
      return;
    }

    // Add to in-memory array and save if requested
    tasks.push(taskText);
    if (save) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Create DOM element for the task
    createTaskElement(taskText);

    // Clear input field if we read from it (i.e., when taskTextArg not provided)
    if (typeof taskTextArg !== 'string') {
      taskInput.value = '';
    }
  }

  /**
   * Load tasks from localStorage and render them in the DOM.
   * This function populates the in-memory tasks array and creates DOM elements
   * without re-saving them (to avoid duplication).
   */
  function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    // Initialize in-memory tasks array
    tasks = storedTasks.slice();

    // Clear current list in case there's leftover content
    taskList.innerHTML = '';

    // Create DOM elements for each stored task (do not save again)
    storedTasks.forEach(taskText => {
      createTaskElement(taskText);
    });
  }

  // Attach event listeners

  // Click on "Add Task" button
  addButton.addEventListener('click', () => addTask());

  // Press Enter in the input field to add task
  taskInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Load tasks from localStorage when the page loads
  loadTasks();
});
