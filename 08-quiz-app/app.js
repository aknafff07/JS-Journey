// 1. DATA SOAL (Array of Objects)
const questions = [
    {
        question: "Apa singkatan dari HTML?",
        answers: [
            { text: "Hyper Text Preprocessor", correct: false },
            { text: "Hyper Text Markup Language", correct: true }, // Jawaban Benar
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Hyper Text Multiple Language", correct: false },
        ]
    },
    {
        question: "Tag mana yang digunakan untuk membuat teks tebal?",
        answers: [
            { text: "<i>", correct: false },
            { text: "<bold>", correct: false },
            { text: "<b>", correct: false }, // Jebakan (sekarang lebih umum strong)
            { text: "<strong>", correct: true },
        ]
    },
    {
        question: "Bahasa pemrograman mana yang berjalan di browser?",
        answers: [
            { text: "Java", correct: false },
            { text: "C++", correct: false },
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true },
        ]
    }
    // Silakan tambah soal sendiri...
];

// 2. STATE (Variabel Berubah)
let currentQuestionIndex = 0;
let score = 0;

// 3. SELEKSI ELEMEN
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score-display');
const questionNumber = document.getElementById('question-number');
const quizArea = document.getElementById('quiz-area');
const resultArea = document.getElementById('result-area');
const finalScore = document.getElementById('final-score');
const totalQuestions = document.getElementById('total-questions');

// 4. FUNGSI UTAMA

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.classList.add('hidden'); // Sembunyikan tombol next
    showQuestion();
}

function showQuestion() {
    resetState(); // Hapus jawaban soal sebelumnya
    
    // Ambil data soal saat ini
    let currentQuestion = questions[currentQuestionIndex];
    let qNo = currentQuestionIndex + 1;

    // Tampilkan Text
    questionText.textContent = currentQuestion.question;
    questionNumber.textContent = `Soal ${qNo} / ${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;

    // Loop untuk membuat tombol jawaban
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        
        // Styling Tailwind untuk tombol jawaban
        button.className = "bg-indigo-800 p-4 rounded-xl text-left hover:bg-indigo-700 transition border-2 border-transparent";
        
        // Simpan data kebenaran di tombol (dataset)
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hidden'); // Sembunyikan tombol next
    // Hapus semua tombol jawaban lama (child elements)
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    // Logika Skor & Warna
    if (isCorrect) {
        selectedBtn.classList.add("bg-green-600", "border-green-400"); // Hijau
        score++;
    } else {
        selectedBtn.classList.add("bg-red-600", "border-red-400"); // Merah
    }

    // Tampilkan jawaban yang benar (agar user tahu jika dia salah)
    // Array.from() mengubah HTMLCollection menjadi Array agar bisa di-forEach
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("bg-green-600", "bg-opacity-50"); // Kasih hint hijau transparan
        }
        button.disabled = true; // Matikan semua tombol agar tidak bisa klik 2x
        button.classList.remove("hover:bg-indigo-700"); // Hilangkan efek hover
    });

    nextBtn.classList.remove('hidden'); // Munculkan tombol next
}

// Event Listener Tombol Next
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++; // Pindah ke index soal berikutnya
    
    if (currentQuestionIndex < questions.length) {
        showQuestion(); // Tampilkan soal baru
    } else {
        showScore(); // Soal habis, tampilkan skor
    }
});

function showScore() {
    quizArea.classList.add('hidden'); // Sembunyikan Kuis
    resultArea.classList.remove('hidden'); // Munculkan Hasil
    
    finalScore.textContent = score;
    totalQuestions.textContent = questions.length;
}

// Mulai Kuis
startQuiz();