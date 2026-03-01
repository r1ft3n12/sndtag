// script.js
const video = document.getElementById('myVideo');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// Функция для включения полноэкранного режима для элемента
function openFullscreen(element) {
    if (element.requestFullscreen) {
        element.requestFullscreen();
    } else if (element.mozRequestFullScreen) { // Firefox
        element.mozRequestFullScreen();
    } else if (element.webkitRequestFullscreen) { // Chrome, Safari and Opera
        element.webkitRequestFullscreen();
    } else if (element.msRequestFullscreen) { // IE/Edge
        element.msRequestFullscreen();
    }
}

// 1. Пытаемся запустить видео автоматически (без звука)
let playPromise = video.play();

if (playPromise !== undefined) {
    playPromise.then(() => {
        console.log('Видео играет без звука');
        // 2. Теперь, когда видео точно играет, включаем звук.
        // Это не заблокируется браузером, так как является реакцией на действие пользователя (загрузка страницы)
        // Но на деле, для включения звука без действия пользователя, придется пойти на хитрость.
        // Браузеры блокируют автоматическое воспроизведение с любым звуком выше нуля.
        video.muted = false; // <-- Этот код, скорее всего, НЕ сработает автоматически.
        console.log('Попытка включить звук (может быть заблокирована)...');
    }).catch(error => {
        console.log('Автозапуск не удался:', error);
        // Если видео не запустилось, возможно, пользователю нужно нажать на кнопку.
        // Показываем кнопку запуска видео.
    });
}

// 3. Обработка нажатия на кнопку "На весь экран"
fullscreenBtn.addEventListener('click', () => {
    // Включаем полноэкранный режим для контейнера или самого видео
    const container = document.querySelector('.video-container');
    openFullscreen(container);
});