import { useState } from "react";
import {createNote} from "../api/notesApi";
import { Link } from "react-router-dom";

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
        <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto mt-8 bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8 space-y-6"
        >
            <div className="flex flex-col gap-2">
                <label htmlFor="title" className="text-sm font-medium text-gray-700">Title</label>
                <input
                    required
                    maxLength={150}
                    type="text"
                    name="title"
                    id="title"
                    value={title}
                    onChange={(e)=> setTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter note title"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="content" className="text-sm font-medium text-gray-700">Content</label>

                <textarea
                    required
                    name="content"
                    id="content"
                    value={content}
                    onChange={(e)=> setContent(e.target.value)}
                    rows={10}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Write your note here..."
                />
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                    {loading? "Adding..." : "Add Note"}
                </button>

                <Link to='/notes' className="inline-flex items-center px-5 py-2.5 text-gray-700 font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">Cancel</Link>
            </div>
            
            {error && (
                <p className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
                    {error}
                </p>
            )}
        </form>
    );
}

export default NoteForm;