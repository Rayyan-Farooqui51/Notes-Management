import NoteForm from "../components/NoteForm"
import { useNavigate } from "react-router-dom";

function NoteCreatePage() {
    const navigate = useNavigate();
    const onNoteCreated = () =>{
        navigate('/notes');
    }
    return (
        <>
        <NoteForm onNoteCreated={onNoteCreated} />
        </>
    );
}

export default NoteCreatePage;