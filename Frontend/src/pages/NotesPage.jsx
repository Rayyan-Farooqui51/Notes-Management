import { useEffect, useState } from "react";
import { getAllNotes } from "../api/notesApi";
import NoteCard from "../components/NoteCard";

function NotesPage() {
    const [notes,setNotes] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    useEffect(()=>{
        getAllNotes()
        .then((response) => setNotes(response.data))
        .catch((error)=> setError(error.message))
        .finally(()=>setLoading(false))
    },[])

    if(loading) return <p>Loading notes...</p>;

    if(error) return <p>{error}</p>;

    if(notes.length === 0) return <p>No notes found.</p>

    return(
        <>
            <h1>My Notes</h1>
            {notes.map((note)=>(
                <NoteCard key={note.id} note={note}/>
            ))}
        </>
    )
}

export default NotesPage;