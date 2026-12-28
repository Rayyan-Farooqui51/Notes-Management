import { useEffect, useState } from "react";
import { getAllNotes } from "../api/notesApi";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

function NotesPage() {
    const [notes,setNotes] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    const loadNotes = async () => {
        setError(null);
        try{
            const response = await getAllNotes();
            
            setNotes(response.data);
        }
        catch(error){
            setError(error.response?.data?.message || "Failed to load notes.");
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        loadNotes();
    },[])

    if(loading) return <p>Loading notes...</p>;

    if(error) return <p>{error}</p>;

    return (
        <>
            <h1>My Notes</h1>
            <NoteForm onNoteCreated={loadNotes}/>

           {notes.length === 0 ? (
                <p>No notes found.</p>
                ) : (
                notes.map((note) => (
                    <NoteCard key={note.id} note={note} />
                ))
            )}

            

        </>
    )

    
}

export default NotesPage;