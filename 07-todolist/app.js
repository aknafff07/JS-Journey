// 1. Seleksi Elemen
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. STATE (Data Utama Kita)
// Coba ambil data dari LocalStorage saat pertama kali load
// JSON.parse mengubah string text menjadi Array JavaScript asli
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 3. Fungsi Render (Menampilkan Data ke HTML)
function render() {
    // Kosongkan list dulu agar tidak duplikat saat dirender ulang
    todoList.innerHTML = '';

    // Loop data todos
    todos.forEach((todo, index) => {
        // Buat elemen HTML string dengan Template Literals (Backticks)
        // Kita gunakan ternary operator untuk mengecek status completed
        const html = `
        <li class="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border-l-4 ${todo.completed ? 'border-green-500 bg-green-50' : 'border-blue-500'}">
            
            <span class="flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}" 
                  onclick="toggleComplete(${index})">
                ${todo.text}
            </span>

            <button onclick="deleteTodo(${index})" 
                    class="text-red-400 hover:text-red-600 ml-4 font-bold transition">
                ✕
            </button>
        </li>
        `;
        
        // Masukkan ke dalam UL
        todoList.insertAdjacentHTML('beforeend', html);
    });
}

// 4. Fungsi Tambah Todo
function addTodo() {
    const value = todoInput.value;
    
    // Validasi: Jangan tambah jika kosong
    if (value === '') {
        alert("Tulis sesuatu dong!");
        return;
    }

    // Buat object todo baru
    const newTodo = {
        text: value,
        completed: false
    };

    // Masukkan ke Array State
    todos.push(newTodo);

    // Simpan & Render
    saveAndRender();
    
    // Reset input
    todoInput.value = '';
}

// 5. Fungsi Hapus Todo
// Kita expose ke window agar bisa dipanggil dari onclick di HTML string
window.deleteTodo = function(index) {
    // Hapus 1 item berdasarkan index
    todos.splice(index, 1);
    saveAndRender();
}

// 6. Fungsi Toggle Selesai/Belum
window.toggleComplete = function(index) {
    // Balik status completed (true jadi false, false jadi true)
    todos[index].completed = !todos[index].completed;
    saveAndRender();
}

// 7. Helper: Simpan ke LocalStorage & Render
function saveAndRender() {
    // Simpan array ke LocalStorage (harus diubah jadi String dulu pakai JSON.stringify)
    localStorage.setItem('todos', JSON.stringify(todos));
    render();
}

// 8. Event Listener
addBtn.addEventListener('click', addTodo);

// Fitur tambahan: Tekan Enter untuk menambah
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Panggil render() saat pertama kali web dibuka agar data lama muncul
render();