import NotesPage from './pages/NotesPage'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import NoteDetailPage from './pages/NoteDetailPage'

function App() {

    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
            <Route path='/' element={<Navigate to='/notes' replace />} />
            <Route path='/notes' element={<NotesPage/>}/>
            <Route path='/notes/:id'element={<NoteDetailPage/>} />
            </>
        )
    )

    return <RouterProvider router={router}/>
}

export default App
