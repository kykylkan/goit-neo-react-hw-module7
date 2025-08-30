# goit-neo-react-hw-module7

Фінальна домашня робота — Книга контактів із асинхронним Redux + мемоізація.

## Швидкий старт

```bash
pnpm i # або npm i / yarn
pnpm dev # або npm run dev
```

### Налаштування бекенду

1. Створи застосунок на [mockapi.io](https://mockapi.io) і ресурс **contacts** з полями `name` та `phone`.
2. Скопіюй базовий URL (напр. `https://<your-app>.mockapi.io`).
3. Додай файл `.env` у корінь проєкту:

```
VITE_API_BASE_URL=https://<your-app>.mockapi.io
```

> **Важливо:** В репозиторії **немає** Redux Persist (PersistGate/ persistReducer), як того вимагає завдання.

## Структура

- `src/redux/contactsOps.js` — `createAsyncThunk` операції: `fetchContacts`, `addContact`, `deleteContact` (axios)
- `src/redux/contactsSlice.js` — `items/loading/error`, `extraReducers`, селектори `selectContacts`, `selectLoading`, `selectError`, **мемоізований** `selectFilteredContacts`
- `src/redux/filtersSlice.js` — `changeFilter`, `selectNameFilter`
- `src/components/*` — окремі папки з `.jsx` і `.module.css` файлами
- `src/main.jsx` — `Provider store`, **немає** `PersistGate`
- `src/App.jsx` — `useEffect` з `dispatch(fetchContacts())`

## Деплой на Vercel

- Імпортуй репозиторій.
- У Vercel → Settings → Environment Variables додай `VITE_API_BASE_URL`.
- Build Command: `vite build` (за замовчуванням), Output: `dist`.

## Fastcheck чек-лист

- [x] Репозиторій публічний, Vite, без помилок у консолі.
- [x] `src/components`, `src/redux`, `src/main.jsx` — **є**.
- [x] `store.js` використовує `configureStore`, без `persistReducer`.
- [x] `filtersSlice.js` — `createSlice`, `changeFilter`, `selectNameFilter`, `filtersReducer`.
- [x] `contactsSlice.js` — `createSlice`, `extraReducers` для `fetchContacts/addContact/deleteContact` (`pending/fulfilled/rejected`), `contactsReducer`, `selectFilteredContacts`.
- [x] `contactsOps.js` — `axios`, `createAsyncThunk`, `try/catch` з `rejectWithValue`.
- [x] `main.jsx` — `Provider` зі `store`, **без** `PersistGate`, всередині `<App />`.
- [x] `ContactList.jsx` — **без пропсів**, використовує `useSelector(selectFilteredContacts)`.

## Лінт і формат

```
pnpm format
```
