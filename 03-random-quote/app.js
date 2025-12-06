const btn = document.getElementById("btn");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");

// Data quote
const quote = [
    {
        text: "Hidup adalah 10% apa yang terjadi padamu dan 90% bagaimana kamu meresponnya.",
        author: "Charles R. Swindoll"
    },
    {
        text: "Jangan menunggu. Waktu tidak akan pernah tepat.",
        author: "Napoleon Hill"
    },
    {
        text: "Kesuksesan adalah kumpulan usaha kecil yang dilakukan setiap hari.",
        author: "Robert Collier"
    },
    {
        text: "Jika kamu ingin mengangkat dirimu, angkat orang lain.",
        author: "Booker T. Washington"
    },
    {
        text: "Satu-satunya cara melakukan pekerjaan hebat adalah mencintai apa yang kamu lakukan.",
        author: "Steve Jobs"
    }
]

// fungsi untuk menampilkan quote acak
function tampilkanQuote(){
    const randomIndex = Math.floor(Math.random() * quote.length);
    const q = quote[randomIndex];

    quoteText.textContent = q.text;
    quoteAuthor.textContent = "- " + q.author;
}

btn.addEventListener("click", tampilkanQuote);