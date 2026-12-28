import { useState } from "react";
import {createNote} from "../api/notesApi";

function NoteForm({onNoteCreated}) {

    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try{
            await createNote({
                title:title.trim(),
                content:content.trim()
            });
        
            setTitle("");
            setContent("");

            onNoteCreated();
        }
        catch(error){
            setError(error.response?.data?.message || "Something went wrong.")
        }
        finally{
            setLoading(false);
        }

    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
                <input required maxLength={150} type="text" name="title" id="title" value={title} onChange={(e)=> setTitle(e.target.value)}/>
            

            <label htmlFor="content">Content</label>
                <textarea required name="content" id="content" value={content} onChange={(e)=> setContent(e.target.value)} />

            <button type="submit" disabled={loading} >
                {loading? "Adding" : "Add"}
            </button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default NoteForm;