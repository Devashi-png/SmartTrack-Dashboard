// Sidebar navigation functionality
const menuItems = document.querySelectorAll(".menu li");
const pages = document.querySelectorAll(".content");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        // Remove active states from all menu items and pages
        menuItems.forEach(i => i.classList.remove("active"));
        pages.forEach(p => p.classList.remove("active"));

        // Add active class to the clicked menu item and corresponding page
        item.classList.add("active");
        document.getElementById(item.dataset.page).classList.add("active");
    });
});

// To-Do List Functionality and Attendance Tab Functionality
document.addEventListener("DOMContentLoaded", function() {
    // --- To-Do List Code ---
    const addTaskBtn = document.getElementById("addTaskBtn");
    const newTaskInput = document.getElementById("newTaskInput");
    const todoList = document.getElementById("todoList");

    addTaskBtn.addEventListener("click", addTask);
    newTaskInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    function addTask() {
        const taskText = newTaskInput.value.trim();
        if (taskText === "") {
            return;
        }

        const listItem = document.createElement("li");
        listItem.classList.add("todo-item");

        listItem.innerHTML = `
            <div class="todo-item-content">
                <input type="checkbox">
                <span>${taskText}</span>
            </div>
            <button class="delete-btn"><i class="fas fa-trash-alt"></i></button>
        `;

        todoList.appendChild(listItem);
        newTaskInput.value = "";

        listItem.querySelector(".delete-btn").addEventListener("click", function() {
            todoList.removeChild(listItem);
        });

        listItem.querySelector('input[type="checkbox"]').addEventListener('change', function() {
            if (this.checked) {
                listItem.classList.add('completed-task');
            } else {
                listItem.classList.remove('completed-task');
            }
        });
    }

    // --- Attendance Tab Functionality ---
    const attendanceTabs = document.querySelectorAll('#attendance .tabs button');
    const attendanceDataSections = document.querySelectorAll('#attendance .attendance-data');

    attendanceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            attendanceTabs.forEach(t => t.classList.remove('active'));
            // Add active class to the clicked tab
            tab.classList.add('active');

            // Hide all data sections
            attendanceDataSections.forEach(section => {
                section.classList.add('hidden');
            });

            // Show the corresponding data section
            const target = tab.dataset.view;
            document.getElementById(`attendance-${target}`).classList.remove('hidden');
        });
    });

    // --- Initialize Flatpickr Calendar ---
    flatpickr("#date-picker", {
        dateFormat: "Y-m-d", // Year-Month-Day format
        // Add more options here if needed, like month selection
    });
});