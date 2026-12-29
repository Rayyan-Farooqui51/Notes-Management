import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getNoteById, updateNote } from "../api/notesApi";

function NoteEditorPage() {
    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    const [saving, setSaving] = useState(false);
    const [savingError,setSavingError] = useState(null);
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
        setSavingError(null);
        try{
            const note = {
                title:title.trim(),
                content:content.trim()
            };
            await updateNote(id,note);
            navigate(`/notes/${id}`)
        }
        catch(error){
            setSavingError(error.response?.data?.message|| error.message || "Cannot update note");
        }
        finally{
            setSaving(false);
        }
        
    }

    if (loading) {
        return (
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <p className="text-center text-gray-500 py-12">
                    Loading note...
                </p>
            </main>
        );
    }
    
    if (error !== null) {
        return (
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                <p className="p-4 text-red-700 bg-red-50 border border-red-200 rounded-lg">
                    {error}
                </p>
            </main>
        );
    }

    return(
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            <div className="max-w-3xl mx-auto mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Note</h1>
                <p className="mt-2 text-gray-500 text-sm sm:text-base">Make changes to your note and save them.</p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-6"
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="title" className="text-sm font-medium text-gray-700">Title</label>
                    <input
                        required
                        maxLength={150}
                        id="title"
                        disabled={saving}
                        type="text"
                        value={title}
                        onChange={(e)=>{
                            setTitle(e.target.value);
                            setSavingError(null);
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="content" className="text-sm font-medium text-gray-700">Content</label>
                    <textarea
                        rows={10}
                        required
                        id="content"
                        disabled={saving}
                        value={content}
                        onChange={(e)=>{
                            setContent(e.target.value);
                            setSavingError(null);
                        }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 transition-colors"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <Link
                        to={`/notes/${id}`}
                        className="inline-flex items-center px-4 py-2  text-gray-700 font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap shrink-0"
                    >
                        Cancel
                    </Link> 
                </div>

                {savingError && (
                    <p className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                        {savingError}
                    </p>
                )}
            </form>
        </main>
    )

}

export default NoteEditorPage;