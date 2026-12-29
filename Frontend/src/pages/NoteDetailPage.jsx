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

    const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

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

    if(loading) {
        return(
            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                <p className="text-gray-500 text-center py-12">Loading Note...</p>
            </main>
        ); 
    }
        
    if(error !== null){
        return(
            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                <p className="p-4 text-red-700 bg-red-50 border border-red-200 rounded-lg">{error}</p>

            </main>
        ) 
    } 

    if(note !== null) return( 
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <article className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8">
                <header>
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">{note.title}</h1>
                    <div className="flex flex-col sm:flex-row sm:gap-6 gap-2 text-sm text-gray-500">
                        <p>
                            Created: <time dateTime={note.createdAt}>
                                {dateTimeFormatter.format(new Date(note.createdAt))}
                            </time>
                        </p>

                        <p>
                            Last updated: <time dateTime={note.updatedAt}>
                                {dateTimeFormatter.format(new Date(note.updatedAt))}
                            </time>
                        </p>
                    </div>
                </header>
                <section className="mt-8 pt-6 border-t border-gray-200">
                    <p className="whitespace-pre-wrap wrap-break-word text-gray-700 leading-7">{note.content}</p>
                </section>
                <div className="flex flex-wrap items-center gap-3 mt-8">
                    <Link
                        to={`/notes/${id}/edit`}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Edit
                    </Link>

                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {deleting ?"Deleting..." : "Delete"}
                    </button>

                    <Link
                        to='/notes'
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                        Back
                    </Link>
                </div>
                {deleteError !== null && (
                    <p className="mt-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                        {deleteError}
                    </p>
                )}
            </article>
        </main>
    )

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <p className="text-center text-gray-500 py-12 bg-gray-50 border border-gray-200 rounded-lg">
                Note not available.
            </p>
        </main>
    );
}

export default NoteDetailPage;