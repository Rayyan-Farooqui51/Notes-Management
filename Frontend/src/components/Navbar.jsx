import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <header>
            <div>
                <div>
                    <Link to='/notes'>My Notes</Link>
                </div>
                <div>
                    <Link to='/notes'>All Notes</Link>
                </div>
                <div>
                    <Link to='/notes/new'>Create Note +</Link>
                </div>
            </div>
        </header>
    );
}

export default Navbar;