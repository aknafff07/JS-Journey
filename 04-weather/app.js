const btn = document.getElementById("btnCari");
const inputKota = document.getElementById("kota");

const namaKota = document.getElementById("namaKota");
const temperatur = document.getElementById("temperatur");
const cuaca = document.getElementById("cuaca");

// fungsi mengambil data cuaca
async function cariCuaca() {
    const kota = inputKota.value.trim();

    if(kota == ""){
        alert("Nama kota tidak boleh kosong");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=439d4b804bc8187953eb36d2a8c26a02&units=metric&lang=id`;

    try{
        const res = await fetch(url);

        if(!res.ok){
            throw new Error("Kota tidak ditemukan");
        }

        const data = await res.json();

        // update tampilan
        namaKota.textContent = `${data.name}, ${$data.sys.county}`;
        temperatur.textContent = `Suhu: ${data.main.temp}°C`;
        cuaca.textContent = `Cuaca: ${data.weather[0].description}`;
    } catch(error) {
        namaKota.textContent = "";
        temperatur.textContent = "";
        cuaca.textContent = "";
        alert(error.message);
    }
}

// event click
btn.addEventListener("click", cariCuaca());

// event enter
inputKota.addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        cariCuaca
    }
})