package com.notesmanagement.dto.response;

import java.time.LocalDateTime;

public record NoteResponse(Long id, String title, String content, LocalDateTime createdAt, LocalDateTime updatedAt) {}
