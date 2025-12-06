const form = document.getElementById("todoForm");
const input = document.getElementById("inputTugas");
const listTugas = document.getElementById("listTugas");

// array penyimpanan tugas
let tugas = [];

// menampilkan ulang seluruh daftar
function renderList(){
    listTugas.innerHTML = "";

    tugas.forEach((item, index) => {
        // buat element li
        let li = document.createElement("li");

        // teks tugas
        let teks = document.createElement("span");
        teks.textContent = item.nama;
        if(item.selesai) teks.classList.add("selesai");

        // tombol selesai
        let btnSelesai = document.createElement("button");
        btnSelesai.textContent = item.selesai ? "Undo" : "Selesai";
        btnSelesai.addEventListener("click", function() {
            tugas[index].selesai = !tugas[index].selesai;
            renderList();
        });

        // tombol hapus
        let btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.addEventListener("click", () =>{
            tugas.splice(index, 1);
            renderList();
        });

        li.appendChild(teks);
        li.appendChild(btnSelesai);
        li.appendChild(btnHapus);

        listTugas.appendChild(li);
    });
}

// event form submit
form.addEventListener("submit", (event) =>{
    event.preventDefault(); // mencegah reload halaman

    let namaTugas = input.value;

    // tambah tugas ke array
    tugas.push({
        nama: namaTugas,
        selesai: false
    })

    input.value = "";
    renderList();
})