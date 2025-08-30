import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ContactForm from './components/ContactForm/ContactForm.jsx';
import ContactList from './components/ContactList/ContactList.jsx';
import SearchBox from './components/SearchBox/SearchBox.jsx';
import { fetchContacts } from './redux/contactsOps.js';
import { selectError, selectLoading } from './redux/contactsSlice.js';

export default function App() {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className="container">
      <div className="card">
        <h1>Книга контактів</h1>
        <SearchBox />
        <ContactForm />
        {loading && <p>Завантаження...</p>}
        {error && <p style={{ color: 'crimson' }}>Помилка: {error}</p>}
        <ContactList />
        <small className="muted">
          Бекенд: <code>{import.meta.env.VITE_API_BASE_URL || 'NOT SET'}</code>
        </small>
      </div>
    </div>
  );
}
