import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <header className='bg-white border-b border-gray-200'>
            <nav aria-label="Main navigation"  className='max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-4'>
                <div className='text-lg sm:text-2xl font-bold text-gray-900 whitespace-nowrap'>
                    <Link to='/notes'>My Notes</Link>
                </div>
                <div className='flex items-center gap-2 sm:gap-6'>
                    <Link to='/notes' className='text-sm sm:text-base text-gray-600 hover:text-blue-600 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'>All Notes</Link>
                    <Link to='/notes/new' className='bg-blue-600 text-white text-sm sm:text-base px-2.5 sm:px-4 py-2 rounded-lg hover:bg-blue-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'>Create Note</Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;