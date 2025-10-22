import React, { useState } from 'react';

function NoteInput({ addNote }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [titleCharLimit] = useState(50);

  const onTitleChangeHandler = (event) => {
    const newTitle = event.target.value;
    if (newTitle.length <= titleCharLimit) {
      setTitle(newTitle);
    }
  };

  const onBodyChangeHandler = (event) => {
    setBody(event.target.value);
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (title.trim() && body.trim()) {
      addNote({ title, body });
      setTitle('');
      setBody('');
    }
  };

  return (
    <div className="note-input">
      <h2>Buat Catatan</h2>
      <form onSubmit={onSubmitHandler}>
        <p className="note-input__title__char-limit">
          Sisa karakter: {titleCharLimit - title.length}
        </p>
        <input 
          className="note-input__title" 
          type="text" 
          placeholder="Ini adalah judul..." 
          value={title} 
          onChange={onTitleChangeHandler} 
          required 
        />
        <textarea 
          className="note-input__body" 
          type="text" 
          placeholder="Tuliskan catatanmu di sini..." 
          value={body} 
          onChange={onBodyChangeHandler} 
          required 
        />
        <button type="submit">Buat</button>
      </form>
    </div>
  );
}

export default NoteInput;