package com.notesmanagement.service;

import com.notesmanagement.dto.request.NoteRequest;
import com.notesmanagement.dto.response.NoteResponse;
import com.notesmanagement.entity.Note;
import com.notesmanagement.exception.ResourceNotFoundException;
import com.notesmanagement.repository.NoteRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class NoteService {
    private final NoteRepository noteRepository;

    public NoteService(NoteRepository noteRepository){
        this.noteRepository = noteRepository;
    }

    public NoteResponse createNote(NoteRequest noteRequest){
        Note note = new Note(noteRequest.getTitle(), noteRequest.getContent());

        Note savedNote = noteRepository.save(note);

        return convertNote(savedNote);
    }

    public List<NoteResponse> getAllNotes(){
        List<Note> notes = noteRepository.findAll();
        List<NoteResponse> noteResponses = new ArrayList<>();

        notes.forEach(note -> noteResponses.add(convertNote(note)));

        return noteResponses;
    }

    public NoteResponse getNoteById(Long id){
        Optional<Note> noteOptional = noteRepository.findById(id);

        Note note = noteOptional.orElseThrow(()-> new ResourceNotFoundException("Note not found with id: " + id));

        return convertNote(note);
    }

    @Transactional
    public NoteResponse updateNote(Long id, NoteRequest noteRequest){
        Note note = noteRepository.findById(id).orElseThrow(
                ()-> new ResourceNotFoundException(("Note not found with id: " + id))
        );

        note.setTitle(noteRequest.getTitle());
        note.setContent(noteRequest.getContent());

        noteRepository.flush();
        return convertNote(note);
    }

    @Transactional
    public void deleteNote(Long id){
        noteRepository.delete(noteRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException(("Note not found with id: " + id))));
    }

    private NoteResponse convertNote(Note note){
        return new NoteResponse(note.getId(), note.getTitle(), note.getContent(), note.getCreatedAt(), note.getUpdatedAt());
    }

}
