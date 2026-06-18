document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const popup = document.getElementById('popup');
    const closePopupBtn = document.getElementById('closePopup');
    const confettiContainer = document.querySelector('.confetti-container');
    const mainImage = document.getElementById('mainImage');
    const mainContainer = document.querySelector('.container');


    const noClickPhotos = [
        '2.jpeg', '1.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpg', '8.jpg'
    ];

    let currentPhotoIndex = 0;

    // ✅ Hayır butonuna basılınca
    noBtn.addEventListener('click', () => {

        // ✅ Fotoğraf değiştir
        currentPhotoIndex = (currentPhotoIndex + 1) % noClickPhotos.length;
        mainImage.src = noClickPhotos[currentPhotoIndex];

        // Animasyon efekti
        mainImage.style.transform = 'scale(1.1)';
        setTimeout(() => mainImage.style.transform = 'scale(1)', 300);

        // ✅ Kaçma hareketi
        const containerRect = mainContainer.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        // Kaçış mesafesi
        const move = 80;

        let newX = noBtn.offsetLeft + move;
        let newY = noBtn.offsetTop - move;

        // ✅ Sağ sınırı geçiyorsa sola kaç
        if (btnRect.right + move > containerRect.right - 20) {
            newX = noBtn.offsetLeft - move;
        }

        // ✅ Sol sınırı geçiyorsa sağa kaç
        if (btnRect.left - move < containerRect.left + 20) {
            newX = noBtn.offsetLeft + move;
        }

        // ✅ Yukarı çıkamazsa aşağı kaçsın
        if (btnRect.top - move < containerRect.top + 20) {
            newY = noBtn.offsetTop + move;
        }

        // ✅ Aşağı sınıra düşmesin
        if (newY + btnRect.height > containerRect.height - 20) {
            newY = containerRect.height - btnRect.height - 20;
        }

        // ✅ Konumu uygula
        noBtn.style.left = newX + "px";
        noBtn.style.top = newY + "px";
    });

    // ✅ EVET butonu
    yesBtn.addEventListener('click', () => {
        popup.classList.add('show');
        generateConfetti();
    });

    // ✅ Pop-up kapatma
    closePopupBtn.addEventListener('click', () => {
        popup.classList.remove('show');
        confettiContainer.innerHTML = '';
    });

    // ✅ Konfeti
    function generateConfetti() {
        const colors = [
            '#f44336', '#e91e63', '#9c27b0', '#673ab7',
            '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4',
            '#009688', '#4CAF50', '#8BC34A', '#CDDC39',
            '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'
        ];

        const numConfetti = 100;

        for (let i = 0; i < numConfetti; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.setProperty('--confetti-color', colors[Math.floor(Math.random() * colors.length)]);
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.animationDuration = `${Math.random() * 2 + 3}s`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            confettiContainer.appendChild(confetti);
        }
    }
});
