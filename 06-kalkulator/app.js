// seleksi elemen
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// logika kalkulator
// gunakan foreach untuk memberi event listener ke setiap tombol
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute('data-value');
        const action = button.getAttribute('data-action');

        //logika utama
        if(value){
            handleNumber(value);
        }else if(action){
            handleAction(action);
        }
    })
})

// fungsi menangani angka/operator
const handleNumber = (value) => {
    // mencegah operator ganda di awal
    if(display.value === "Error") display.value = "";
    display.value += value;
}

// fungsi menangani aksi khusus (ac, del, =)
const handleAction = (action) => {
    switch(action){
        case 'clear':
            display.value = '';
            break;
        
        case 'delete':
            display.value = display.value.toString().slice(0, -1);
            break;

        case 'calculate':
            try{
                // fungsi berbahaya tapi efektif untuk belajar: eval()
                // eval() akan menghitung string matematika.
                // note: di project real/production, hindari eval() karena celah keamanan
                if(display.value === '') return;
                display.value = eval(display.value);
            }catch(error){

                display.value = 'error';
                setTimeout(() => {
                    display.value = ''
                }, 1500);
            }
            break;
    }
}