# Настройка Google OAuth для AI Studio

## 📋 Инструкция по настройке

### 1. Получение Google Client ID

1. Перейди на [Google Cloud Console](https://console.cloud.google.com/)
2. Создай новый проект или выбери существующий
3. Перейди в **APIs & Services** → **Credentials**
4. Нажми **Create Credentials** → **OAuth Client ID**
5. Выбери тип приложения: **Web application**
6. Добавь **Authorized JavaScript origins**:
   - `http://localhost:5173` (для разработки)
   - `http://localhost:3000` (альтернативный порт)
   - Твой production URL (когда деплоишь)
7. Добавь **Authorized redirect URIs**:
   - `http://localhost:5173`
   - Твой production URL
8. Скопируй **Client ID**

### 2. Настройка OAuth Consent Screen

1. В Google Cloud Console перейди в **APIs & Services** → **OAuth consent screen**
2. Выбери **External** (для тестирования) или **Internal** (если у тебя Google Workspace)
3. Заполни обязательные поля:
   - App name: **AI Studio**
   - User support email: твой email
   - Developer contact email: твой email
4. Сохрани

### 3. Установка зависимостей

```bash
npm install @react-oauth/google jwt-decode
```

### 4. Создание .env файла

1. Скопируй `.env.example` в `.env`:
```bash
cp .env.example .env
```

2. Открой `.env` и вставь свой Client ID:
```
VITE_GOOGLE_CLIENT_ID=твой_client_id_сюда
```

### 5. Интеграция в проект

#### Вариант A: Отдельная страница входа

Добавь в `src/App.jsx`:

```jsx
import GoogleLogin from './components/GoogleLogin';

function App() {
  return (
    <div className="App">
      <GoogleLogin />
    </div>
  );
}

export default App;
```

#### Вариант B: Добавить на существующую страницу

Импортируй компонент где нужно:

```jsx
import GoogleLogin from './components/GoogleLogin';

// Используй внутри твоего компонента
<GoogleLogin />
```

### 6. Запуск проекта

```bash
npm run dev
```

## 🎯 Что делает компонент

- ✅ Кнопка входа через Google
- ✅ Автоматическое декодирование JWT токена
- ✅ Сохранение данных пользователя в localStorage
- ✅ Отображение профиля после входа
- ✅ Функция выхода
- ✅ Обработка ошибок
- ✅ One Tap авторизация (всплывающее окно)

## 📦 Данные пользователя

После успешного входа получаешь:
- `name` - полное имя
- `email` - email
- `picture` - URL аватара
- `sub` - уникальный Google ID
- `email_verified` - подтверждён ли email

## 🔐 Безопасность

1. **НЕ** коммить `.env` файл в Git
2. Добавь `.env` в `.gitignore`
3. Для production используй environment variables на сервере
4. Валидируй токен на backend перед доступом к защищённым ресурсам

## 🚀 Дополнительные возможности

### Добавление backend проверки

Отправь токен на свой сервер для проверки:

```javascript
const response = await fetch('/api/auth/google', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    token: credentialResponse.credential
  })
});
```

### Перенаправление после входа

Раскомментируй в `GoogleLogin.jsx`:

```javascript
window.location.href = '/dashboard';
```

### Использование с React Router

```jsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
// После успешного входа:
navigate('/dashboard');
```

## ❓ Возможные проблемы

### Ошибка: "origin_mismatch"
- Проверь, что в Google Console добавлен правильный origin
- Для локальной разработки: `http://localhost:5173`

### Ошибка: "popup_closed_by_user"
- Пользователь закрыл окно до завершения входа
- Это нормально, просто попробуй войти снова

### Не работает на production
- Добавь production URL в Authorized origins в Google Console
- Обнови VITE_GOOGLE_CLIENT_ID в production environment

## 📚 Ссылки

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [@react-oauth/google npm](https://www.npmjs.com/package/@react-oauth/google)
- [Google Cloud Console](https://console.cloud.google.com/)

---

**Готово!** Теперь у тебя работает вход через Google 🎉