const taskList = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];  // لجلب البيانات
let editTaskId = null;

function renderTasks() {
    taskList.innerHTML = ''; 

    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.classList.add('task-item');
        
        if (task.completed) {
            taskElement.classList.add('completed');
        }

        taskElement.innerHTML = `
            <div class="task-info">
                <span class="task-title">${task.title}</span>
                <span class="task-date"><i class="fa-regular fa-calendar"></i> ${task.date || 'بدون تاريخ'}</span>
            </div>
            <div class="task-actions">
                <button class="action-btn btn-edit" onclick="editTask(${task.id})">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="action-btn btn-check" onclick="toggleComplete(${task.id})">
                    <i class="fa-solid ${task.completed ? 'fa-xmark' : 'fa-check'}"></i>
                </button>
                <button class="action-btn btn-delete" onclick="deleteTask(${task.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>`
        ;

        taskList.appendChild(taskElement);
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));  // بتم هون عملية التخزين
}

addTaskBtn.addEventListener('click', () => {
    editTaskId = null; 
    modalTitle.innerText = 'إضافة مهمة جديدة';
    taskInput.value = '';
    dateInput.value = '';
    modalOverlay.classList.add('active');
});

cancelBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

saveBtn.addEventListener('click', () => {
    const title = taskInput.value.trim();
    const date = dateInput.value;

    if (title === '') {
        alert('الرجاء إدخال اسم المهمة');
        return;
    }

    if (editTaskId !== null) {
        tasks = tasks.map(task => 
            task.id === editTaskId ? { ...task, title: title, date: date } : task
        );
    } else {
        const newTask = {
            id: Date.now(),
            title: title,
            date: date,
            completed: false
        };
        tasks.push(newTask);
    }

    modalOverlay.classList.remove('active');
    renderTasks();
});

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        editTaskId = id;
        modalTitle.innerText = 'تعديل المهمة';
        taskInput.value = task.title;
        dateInput.value = task.date;
        modalOverlay.classList.add('active');
    }
}

function toggleComplete(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function deleteTask(id) {
    if (confirm('هل أنت متأكد من حذف هذه المهمة؟')) {
        tasks = tasks.filter(task => task.id !== id);
        renderTasks();
    }
}

renderTasks();