import { Link } from "react-router-dom";

function NoteCard({note}) {

    return (
        <Link to={`/notes/${note.id}`}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
        </Link>
    );
}

export default NoteCard;