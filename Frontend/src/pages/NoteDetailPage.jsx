import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getNoteById, deleteNote } from "../api/notesApi";

function NoteDetailPage() {
    const [note,setNote] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState(null);
    const navigate = useNavigate();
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

    const handleDelete = async () => {
        const confirmed = window.confirm("Do you want to delete this note?");
        if(!confirmed) return;
        setDeleteError(null);
        setDeleting(true);
        
        try{ 
            await deleteNote(id);
            navigate(`/notes`);
        }
        catch(error){
            setDeleteError(error.response?.data?.message || error.message || "Cannot delete the note.")
        }
        finally{
            setDeleting(false);
        }
    }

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
            {deleteError !== null && <p>{deleteError}</p>}
            <button onClick={handleDelete} disabled={deleting}>{deleting ?"Deleting..." : "Delete"}</button>
        </>
    )

    return <p>Note not available.</p>;
}

export default NoteDetailPage;