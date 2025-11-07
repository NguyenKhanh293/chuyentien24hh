function showCard() {
    // Ẩn bánh
    document.getElementById('cake-container').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('cake-container').style.display = 'none';
    }, 500);

    // Hiển thị bức thư
    const card = document.getElementById('card');
    card.classList.remove('hidden');
    setTimeout(() => {
        card.classList.add('show');
    }, 100);

    // Kích hoạt pháo hoa
    startFireworks();
}

function startFireworks() {
    const fireworksContainer = document.getElementById('fireworks');
    const colors = ['#ff69b4', '#ffd700', '#00bfff', '#ff4500', '#32cd32']; // Màu tươi tắn

    for (let i = 0; i < 50; i++) { // Tạo 50 hạt pháo hoa
        const firework = document.createElement('div');
        firework.classList.add('firework');
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        firework.style.left = Math.random() * 100 + 'vw'; // Vị trí ngẫu nhiên ngang
        firework.style.animationDelay = Math.random() * 2 + 's'; // Delay ngẫu nhiên
        fireworksContainer.appendChild(firework);

        // Xóa hạt sau animation
        setTimeout(() => {
            firework.remove();
        }, 2000);
    }
}