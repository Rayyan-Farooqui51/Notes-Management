import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getNoteById } from "../api/notesApi";
import NoteCard from "../components/NoteCard";

function NoteDetailPage() {
    const [note,setNote] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const {id} = useParams();

    useEffect( ()=>{
        let ignore = false
        const fetchNote = async () =>{
            setLoading(true);
            setError(null);
            setNote(null);
            try{
                const response = await getNoteById(id);
                if(!ignore) setNote(response.data);
            }
            catch(error){
               if(!ignore) setError(error.response?.data?.message || "Cannot get Note.")
            }
            finally{
               if(!ignore) setLoading(false)
            }
        }
        fetchNote();

        return ()=>{
            ignore = true; 
        };

    },[id])

    if(loading) return <p>Loading Note...</p>
    if(error !== null) return <p>{error}</p>
    if(note !== null) return( 
        <>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <small>{new Date(note.createdAt).toLocaleString()}</small>
            <br />
            <small>{new Date(note.updatedAt).toLocaleString()}</small>
            <br />
            <div>
                <Link to={`/notes/${id}/edit`}>Edit</Link>
                <br />
                <Link to='/notes'>Back</Link>
            </div>
        </>
    )

    return <p>Note not available.</p>;
}

export default NoteDetailPage;