// Kita let karna niali ini akan berubah ubah
let count = 0;

// kita pakai const karna elemnt html nya sendiri tidak akan berganti
const value = document.querySelector("#value");

const btnKurang = document.querySelector("#btn-decrease");
const btnReset = document.querySelector("#btn-reset");
const btnTambah = document.querySelector("#btn-increase");

console.log(value);
console.log(btnTambah);

const updateValue = () => {
    value.textContent = count;

    // logika ganti warna
    if(count > 0){
        value.className = "text-6xl font-mono font-bold mb-8 text-green-400";
    }else if(count < 0){
        value.className = "text-6xl font-mono font-bold mb-8 text-red-400";
    }else{
        value.className = "text-6xl font-mono font-bold mb-8 text-blue-400";
    }
}

btnTambah.addEventListener("click", () => {
    count++;

    updateValue();
})

btnKurang.addEventListener("click", () => {
    count--;

    updateValue();
})

btnReset.addEventListener("click", () => {
    count = 0;
    updateValue();
})