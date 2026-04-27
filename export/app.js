// Select DOM Elements
const dataForm = document.getElementById('dataForm');
const dataList = document.getElementById('dataList');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

// State: Load from LocalStorage or initialize with empty array
let users = JSON.parse(localStorage.getItem('users')) || [];

// Function to Render List
function renderList() {
    dataList.innerHTML = '';

    if (users.length === 0) {
        dataList.innerHTML = '<li class="empty-state">No users added yet.</li>';
        return;
    }

    users.forEach((user, index) => {
        const li = document.createElement('li');
        li.className = 'data-item';
        li.innerHTML = `
            <div class="item-info">
                <span class="item-name">${user.name}</span>
                <span class="item-email">${user.email}</span>
            </div>
            <button class="btn-delete" onclick="deleteUser(${index})">Delete</button>
        `;
        dataList.appendChild(li);
    });
}

// Function to Add User
dataForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name && email) {
        // Simple duplicate check (optional)
        if (users.find(u => u.email === email)) {
            alert('This email is already in the list!');
            return;
        }

        const newUser = { name, email };
        users.push(newUser);
        
        // Save to LocalStorage
        saveData();
        
        // Update UI
        renderList();
        
        // Reset Form
        dataForm.reset();
    }
});

// Function to Delete User
window.deleteUser = (index) => {
    users.splice(index, 1);
    saveData();
    renderList();
};

// Function to Save to LocalStorage
function saveData() {
    localStorage.setItem('users', JSON.stringify(users));
}

// Initial Render
renderList();
