import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from '../../redux/contactsOps.js';
import { selectFilteredContacts } from '../../redux/contactsSlice.js';
import styles from './ContactList.module.css';

export default function ContactList() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectFilteredContacts);

  if (!contacts.length) {
    return <p className={styles.empty}>Список контактів порожній</p>;
  }

  return (
    <ul className={styles.list}>
      {contacts.map((c) => (
        <li key={c.id} className={styles.item}>
          <div className={styles.meta}>
            <span className={styles.name}>{c.name}</span>
            <span className={styles.phone}>{c.phone}</span>
          </div>
          <button
            className={styles.delete}
            type="button"
            onClick={() => dispatch(deleteContact(c.id))}
          >
            Видалити
          </button>
        </li>
      ))}
    </ul>
  );
}
