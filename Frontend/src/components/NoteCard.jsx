import { Link } from "react-router-dom";

function NoteCard({note}) {

    const date = new Intl.DateTimeFormat("en-GB", {
        day:"2-digit",
        month:"short",
        year:"numeric"
    }).format(new Date(note.createdAt));

    return (
        <Link
        to={`/notes/${note.id}`}
        className="block bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{note.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-3">{note.content}</p>
            <p className="text-xs text-gray-500 mt-4">Created: {date}</p>
        </Link>
    );
}

export default NoteCard;