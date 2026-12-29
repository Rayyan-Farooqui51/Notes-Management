import NoteForm from "../components/NoteForm"
import { useNavigate } from "react-router-dom";

function NoteCreatePage() {
    const navigate = useNavigate();
    const onNoteCreated = () =>{
        navigate('/notes');
    }
    return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            <div className="max-w-3xl mx-auto mb-8">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Create a New Note</h1>
                <p className="mt-2 text-gray-500 text-sm sm:text-base">Capture your thoughts and keep them organized</p>
            </div>
            <NoteForm onNoteCreated={onNoteCreated} />
        </main>
    );
}

export default NoteCreatePage;