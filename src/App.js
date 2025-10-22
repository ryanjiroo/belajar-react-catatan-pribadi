import React, { useState } from 'react';
import { getInitialData } from './data';
import NoteHeader from './components/NoteHeader';
import NoteInput from './components/NoteInput';
import NoteList from './components/NoteList';

function App() {
  // State untuk data catatan, diambil dari data awal
  const [notes, setNotes] = useState(getInitialData());
  // State untuk query pencarian (Opsional 1)
  const [searchQuery, setSearchQuery] = useState('');

  // Handler untuk menambahkan catatan baru (Kriteria 2)
  const onAddNoteHandler = ({ title, body }) => {
    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: +new Date(), // ID unik menggunakan timestamp
        title,
        body,
        archived: false,
        createdAt: new Date().toISOString(),
      }
    ]);
  };

  // Handler untuk menghapus catatan (Kriteria 3)
  const onDeleteHandler = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  // Handler untuk arsip/pindah catatan (Opsional 3)
  const onArchiveHandler = (id) => {
    const updatedNotes = notes.map((note) => 
      note.id === id ? { ...note, archived: !note.archived } : note
    );
    setNotes(updatedNotes);
  };

  // Handler untuk update state pencarian (Opsional 1)
  const onSearchHandler = (query) => {
    setSearchQuery(query);
  };

  // Logika untuk memfilter catatan berdasarkan pencarian (Opsional 1)
  const filteredNotes = notes.filter((note) => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Logika untuk memisahkan catatan aktif dan arsip (Opsional 3)
  const activeNotes = filteredNotes.filter((note) => !note.archived);
  const archivedNotes = filteredNotes.filter((note) => note.archived);

  return (
    <>
      <NoteHeader onSearch={onSearchHandler} />
      <div className="note-app__body">
        <NoteInput addNote={onAddNoteHandler} />
        
        <h2>Catatan Aktif</h2>
        <NoteList 
          notes={activeNotes} 
          onDelete={onDeleteHandler} 
          onArchive={onArchiveHandler} 
        />
        
        <h2>Arsip</h2>
        <NoteList 
          notes={archivedNotes} 
          onDelete={onDeleteHandler} 
          onArchive={onArchiveHandler} 
        />
      </div>
    </>
  );
}

export default App;