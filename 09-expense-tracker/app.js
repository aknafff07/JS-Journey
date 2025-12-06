// 1. SELEKSI ELEMEN
const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// 2. STATE (Ambil dari LocalStorage)
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));

// Jika di storage kosong, pakai array kosong []
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// 3. FUNGSI TAMBAH TRANSAKSI
function addTransaction(e) {
    e.preventDefault(); // Mencegah form submit/refresh halaman

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Mohon isi keterangan dan jumlah');
        return;
    }

    const transaction = {
        id: generateID(),
        text: text.value,
        amount: +amount.value // Tanda '+' mengubah string jadi number (sama seperti parseInt)
    };

    transactions.push(transaction); // Masukkan ke array
    addTransactionDOM(transaction); // Masukkan ke HTML
    updateValues(); // Hitung ulang saldo
    updateLocalStorage(); // Simpan

    // Reset input
    text.value = '';
    amount.value = '';
}

// 4. GENERATE ID ACAK
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// 5. RENDER KE HTML (DOM)
function addTransactionDOM(transaction) {
    // Tentukan tanda +/-
    const sign = transaction.amount < 0 ? '-' : '+';
    
    // Tentukan warna border (Merah untuk minus, Hijau untuk plus)
    const borderClass = transaction.amount < 0 ? 'border-red-500' : 'border-green-500';

    const item = document.createElement('li');

    // Styling Tailwind yang cukup kompleks untuk efek hover hapus
    item.className = `bg-white shadow-sm p-3 rounded flex justify-between items-center border-r-4 ${borderClass} mb-2 group relative overflow-hidden`;

    item.innerHTML = `
        ${transaction.text} 
        <span class="font-bold">${sign}${formatRupiah(Math.abs(transaction.amount))}</span>
        
        <button class="delete-btn absolute left-0 top-0 bottom-0 bg-red-500 text-white px-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-full group-hover:translate-x-0" 
        onclick="removeTransaction(${transaction.id})">
            x
        </button>
    `;

    list.appendChild(item);
}

// 6. UPDATE SALDO & ITUNG-ITUNGAN (CORE LOGIC)
function updateValues() {
    // Ambil hanya angka amount-nya saja dari object transaction
    const amounts = transactions.map(transaction => transaction.amount);

    // 1. Hitung Total Saldo (reduce menjumlahkan semua isi array)
    const total = amounts.reduce((acc, item) => (acc += item), 0);

    // 2. Hitung Pemasukan (Filter yg positif > 0, lalu jumlahkan)
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0);

    // 3. Hitung Pengeluaran (Filter yg negatif < 0, lalu jumlahkan)
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    );

    // Update Tampilan
    balance.innerText = formatRupiah(total);
    money_plus.innerText = `+${formatRupiah(income)}`;
    money_minus.innerText = `-${formatRupiah(expense)}`;
}

// 7. HAPUS TRANSAKSI
function removeTransaction(id) {
    // Kita filter array, buang item yang id-nya sama dengan id yang mau dihapus
    transactions = transactions.filter(transaction => transaction.id !== id);

    updateLocalStorage();
    init(); // Render ulang semua
}

// 8. UPDATE LOCAL STORAGE
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// 9. FORMAT RUPIAH (Intl NumberFormat)
// Fitur bawaan JS modern untuk format uang
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// 10. INIT APP
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();
form.addEventListener('submit', addTransaction);

// Expose removeTransaction ke window agar bisa diakses oleh onclick di HTML string
window.removeTransaction = removeTransaction;