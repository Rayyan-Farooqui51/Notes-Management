import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getNoteById, updateNote } from "../api/notesApi";

function NoteEditorPage() {
    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const [saving, setSaving] = useState(false);
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        let ignore = false;
        const fetchNote = async() =>{
            setLoading(true);
            setError(null);
            setTitle("");
            setContent("");

            try {
                const response = await getNoteById(id);

                if(!ignore) setTitle(response.data.title);
                if(!ignore) setContent(response.data.content);
                
            } catch (error) {
                if(!ignore) setError(error.response?.data?.message || "Cannot get note");
            }
            finally{
                if(!ignore) setLoading(false);
            }

        }

        fetchNote();

        return ()=>{
            ignore = true;
        };

    },[id])

    const handleSubmit =async (e) =>{
        e.preventDefault();

        setSaving(true);
        setError(null);
        try{
            await updateNote(id,{title,content});
            navigate(`/notes/${id}`)
        }
        catch(error){
            setError(error.response?.data?.message|| error.message || "Cannot update note");
        }
        finally{
            setSaving(false);
        }
        
    }

    if(loading) return <p>Loading Notes...</p>
    if(error !== null) return <p>{error}</p>

    if(title !== null && content !== null)
        return(
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input required maxLength={150} id="title" type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
 
                <label htmlFor="content">Content</label>
                <textarea required id="content" value={content} onChange={(e)=>setContent(e.target.value)}/>

                <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
                <br />
                <Link to={`/notes/${id}`}>Cancel</Link>
            </form>
    )

    return <p>Note not available.</p>;
}

export default NoteEditorPage;