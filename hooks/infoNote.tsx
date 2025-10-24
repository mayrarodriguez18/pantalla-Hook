

import { useState } from 'react';


interface Note {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
}


export const useNoteManager = () => {
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  
  const [allNotes, setAllNotes] = useState<Note[]>([]); 

  const saveNote = () => {
    if (!noteTitle.trim() || !noteContent.trim()) {
      alert("Error: El título y el contenido no pueden estar vacíos.");
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(), 
      title: noteTitle,
      content: noteContent,
      timestamp: new Date(),
    };

   
    setAllNotes(prevNotes => [...prevNotes, newNote]);
    setNoteTitle('');
    setNoteContent('');
  };


  const loadNote = (note: Note) => {
    setNoteTitle(note.title);
    setNoteContent(note.content);
  };

  return {
    noteTitle,
    noteContent,
    allNotes,
    setTitle: setNoteTitle,
    setContent: setNoteContent, 
    saveNote,
    loadNote, 
  };
};