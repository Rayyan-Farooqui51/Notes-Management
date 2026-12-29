import { useEffect, useState } from "react";
import { getAllNotes } from "../api/notesApi";
import NoteCard from "../components/NoteCard";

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

    if(loading){
        return(
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <p className="text-gray-500 text-center py-12">Loading notes...</p>
            </main>

        );
    } 

    if(error){
        return(
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <p className="p-4 text-red-700 bg-red-50 border border-red-200 rounded-lg">{error}</p>
            </main>
        );
    }

    return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Notes</h1>
            <p className="text-gray-500 mb-8">All your notes in one place.</p>
            {notes.length === 0 ? (
                <p className="text-center text-gray-500 py-12 bg-gray-50 border border-gray-200 rounded-lg">
                    No notes found. Create your first note to get started.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                    {notes.map((note) => (
                        <NoteCard key={note.id} note={note} />
                    ))}
                </div>
            )}
        </main>
    )

}

export default NotesPage;