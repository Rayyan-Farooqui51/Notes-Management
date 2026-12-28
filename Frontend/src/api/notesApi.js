import apiClient from "./axiosClient";

export function getAllNotes(){
    return apiClient.get('/notes');
}

export function getNoteById(id){
    return apiClient.get(`/notes/${id}`);
}

export function createNote(noteData){
    return apiClient.post('/notes', noteData);
}

export function updateNote(id, noteData){
    return apiClient.put(`/notes/${id}`, noteData);
}

export function deleteNote(id){
    return apiClient.delete(`/notes/${id}`);
}