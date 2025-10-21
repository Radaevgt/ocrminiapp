# OCR Telegram Mini App

Простой OCR сервис для Telegram Mini App, позволяющий распознавать текст с изображений.

## Возможности

- Загрузка изображений (JPG, JPEG, PNG)
- Распознавание текста на русском и английском языках
- Копирование распознанного текста
- Интеграция с Telegram WebApp API
- Адаптивный дизайн с поддержкой темной темы

## Технологии

### Backend
- Node.js + Express
- Tesseract.js (OCR библиотека)
- Multer (загрузка файлов)

### Frontend
- Чистый HTML/CSS/JavaScript
- Telegram WebApp API

## Установка

1. Клонируйте репозиторий:
```bash
git clone <url>
cd ocrminiapp
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите сервер:
```bash
npm start
```

Сервер будет доступен по адресу: `http://localhost:3000`

## Настройка Telegram Bot

1. Создайте бота через [@BotFather](https://t.me/BotFather)
2. Получите токен бота
3. Настройте Mini App через команду `/newapp` в BotFather
4. Укажите URL вашего развернутого приложения

## Развертывание

### Heroku

```bash
heroku create your-app-name
git push heroku main
```

### Vercel / Railway / Render

Просто подключите репозиторий и укажите следующие настройки:
- Build Command: `npm install`
- Start Command: `npm start`
- Port: `3000` (или используйте переменную окружения `PORT`)

## Структура проекта

```
ocrminiapp/
├── server/
│   ├── uploads/        # Временные файлы
│   └── server.js       # Backend сервер
├── public/
│   ├── index.html      # Главная страница
│   ├── style.css       # Стили
│   └── app.js          # Логика frontend
├── package.json
├── .gitignore
└── README.md
```

## API

### POST /api/ocr

Распознавание текста с изображения.

**Параметры:**
- `image` (file) - изображение в формате JPG, JPEG или PNG (макс. 10MB)

**Ответ:**
```json
{
  "success": true,
  "text": "Распознанный текст"
}
```

## Использование

1. Откройте приложение через Telegram Mini App
2. Нажмите на область загрузки и выберите изображение
3. Нажмите "Распознать текст"
4. Скопируйте результат или отправьте в чат

## Лицензия

MIT
