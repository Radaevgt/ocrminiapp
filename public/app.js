// Инициализация Telegram WebApp
let tg = window.Telegram.WebApp;
tg.expand();

// Применяем тему Telegram
document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color || '#ffffff');
document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color || '#000000');
document.documentElement.style.setProperty('--tg-theme-hint-color', tg.themeParams.hint_color || '#999999');
document.documentElement.style.setProperty('--tg-theme-link-color', tg.themeParams.link_color || '#2481cc');
document.documentElement.style.setProperty('--tg-theme-button-color', tg.themeParams.button_color || '#2481cc');
document.documentElement.style.setProperty('--tg-theme-button-text-color', tg.themeParams.button_text_color || '#ffffff');

// Элементы DOM
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const previewImage = document.getElementById('previewImage');
const processBtn = document.getElementById('processBtn');
const loading = document.getElementById('loading');
const result = document.getElementById('result');
const resultText = document.getElementById('resultText');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const copyBtn = document.getElementById('copyBtn');
const newBtn = document.getElementById('newBtn');
const retryBtn = document.getElementById('retryBtn');

let selectedFile = null;

// Обработчики событий
uploadArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFileSelect(file);
    }
});

processBtn.addEventListener('click', processImage);
copyBtn.addEventListener('click', copyText);
newBtn.addEventListener('click', resetApp);
retryBtn.addEventListener('click', resetApp);

// Функции
function handleFileSelect(file) {
    // Проверка типа файла
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.type)) {
        showError('Пожалуйста, выберите JPG, JPEG или PNG файл');
        return;
    }

    // Проверка размера файла (10MB)
    if (file.size > 10 * 1024 * 1024) {
        showError('Файл слишком большой. Максимальный размер: 10MB');
        return;
    }

    selectedFile = file;

    // Показываем превью
    const reader = new FileReader();
    reader.onload = (e) => {
        previewImage.src = e.target.result;
        preview.classList.remove('hidden');
        uploadArea.classList.add('hidden');
        processBtn.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

async function processImage() {
    if (!selectedFile) return;

    // Скрываем кнопку и показываем загрузку
    processBtn.classList.add('hidden');
    loading.classList.remove('hidden');
    error.classList.add('hidden');

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
        const response = await fetch('/api/ocr', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            showResult(data.text);
        } else {
            throw new Error(data.error || 'Ошибка при обработке изображения');
        }
    } catch (err) {
        console.error('Ошибка:', err);
        showError(err.message || 'Произошла ошибка при обработке изображения');
    } finally {
        loading.classList.add('hidden');
    }
}

function showResult(text) {
    if (!text || text.trim() === '') {
        showError('Текст не найден на изображении');
        return;
    }

    resultText.value = text;
    result.classList.remove('hidden');
    preview.classList.add('hidden');

    // Показываем главную кнопку Telegram
    tg.MainButton.setText('Отправить текст');
    tg.MainButton.show();
    tg.MainButton.onClick(() => {
        tg.sendData(text);
    });
}

function showError(message) {
    errorMessage.textContent = message;
    error.classList.remove('hidden');
    processBtn.classList.add('hidden');
}

function copyText() {
    resultText.select();
    document.execCommand('copy');

    // Показываем уведомление
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Скопировано!';
    setTimeout(() => {
        copyBtn.textContent = originalText;
    }, 2000);

    // Можно также использовать Telegram API для вибрации
    if (tg.HapticFeedback) {
        tg.HapticFeedback.notificationOccurred('success');
    }
}

function resetApp() {
    selectedFile = null;
    fileInput.value = '';
    preview.classList.add('hidden');
    result.classList.add('hidden');
    error.classList.add('hidden');
    processBtn.classList.add('hidden');
    uploadArea.classList.remove('hidden');
    tg.MainButton.hide();
}

// Уведомляем Telegram что приложение готово
tg.ready();
