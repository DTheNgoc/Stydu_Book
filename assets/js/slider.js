document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.category-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    const itemWidth = 180 + 24; // 180px min-width + 24px khoảng cách (gap 1.5rem)

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex > track.children.length - 1) {
            currentIndex = track.children.length - 1;
        }
        updateTransform();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = 0;
        }
        updateTransform();
    });

    function updateTransform() {
        track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    }
});
