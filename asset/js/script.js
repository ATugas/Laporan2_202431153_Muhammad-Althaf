function toggleParagraph(index) {
    const paragraphs = document.querySelectorAll('.topic-content');
    const paragraph = paragraphs[index];
    
    if (paragraph.classList.contains('hidden')) {
        const confirm = window.confirm('Apakah Anda ingin menampilkan penjelasan ini?');
        if (confirm) {
            paragraph.classList.remove('hidden');
        }
    } else {
        const confirm = window.confirm('Apakah Anda ingin menyembunyikan penjelasan ini?');
        if (confirm) {
            paragraph.classList.add('hidden');
        }
    }
}

let isDarkMode = false;

function toggleMode() {
    const body = document.body;
    const button = document.getElementById('modeButton');
    
    if (isDarkMode) {
        body.classList.remove('dark-mode');
        button.textContent = 'Ubah Mode Tampilan';
        isDarkMode = false;
    } else {
        body.classList.add('dark-mode');
        button.textContent = 'Kembali ke Mode Terang';
        isDarkMode = true;
    }
}

function goToGambar() {
    window.location.href = 'gambar.html';
}

function goBack() {
    window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', function() {
    const paragraphs = document.querySelectorAll('.topic-content');
    paragraphs.forEach(p => {
        p.classList.remove('hidden');
    });
});