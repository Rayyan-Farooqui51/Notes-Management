import NotesPage from './pages/NotesPage'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import NoteDetailPage from './pages/NoteDetailPage'
import NoteEditorPage from './pages/NoteEditorPage'
import NoteCreatePage from './pages/NoteCreatePage'
import MainLayout from './layouts/MainLayout'

function App() {

    const router = createBrowserRouter(
        createRoutesFromElements(
            <>
                <Route path='/' element={<Navigate to='/notes' replace />} />
                <Route element={<MainLayout/>}>
                <Route path='/notes' element={<NotesPage/>}/>
                <Route path='/notes/:id'element={<NoteDetailPage/>} />
                <Route path='/notes/:id/edit'element={<NoteEditorPage/>} />
                <Route path='/notes/new'element={<NoteCreatePage/>} />
                </Route>
            </>
        )
    )

    return <RouterProvider router={router}/>
}

export default App
