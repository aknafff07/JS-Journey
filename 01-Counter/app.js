let angka = 0;

// Ambil Element
const tampilAngka = document.getElementById("angka");
const tambahBtn = document.getElementById("tambah");
const kurangBtn = document.getElementById("kurang");
const resetBtn = document.getElementById("reset");

// Fungsi update tampilan
function updateTampilan(){
    tampilAngka.textContent = angka;
}

// event tambah
tambahBtn.addEventListener("click", function(){
    angka++;
    updateTampilan();
})

// event kurang
kurangBtn.addEventListener("click", function(){
    angka--;
    updateTampilan();
})

// event reset
resetBtn.addEventListener("click", function(){
    angka = 0;
    updateTampilan();
})