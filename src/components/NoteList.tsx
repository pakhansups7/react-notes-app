import type { Note } from "../types/note";
import type { NoteFormData } from "./NoteForm";
import { NoteItem } from "./NoteItem";

type NoteListProps = {
    notes: Note[];
    editingNoteId: string | null;
    editData: NoteFormData;
    onDeleteNote: (noteId: string) => void;
    onToggleFavorite: (noteId: string) => void;
    onEditNote: (noteId: string) => void;
    onChangeEditData: (data: NoteFormData) => void;
    onSaveEdit: () => void;
    onCancelEdit: () => void;
};

export function NoteList({notes, editingNoteId, editData, onDeleteNote, onToggleFavorite, onEditNote, onChangeEditData, onSaveEdit, onCancelEdit }: NoteListProps) {
    return (
        <ul className="note-list">
            {notes.map((note) => (
                <NoteItem
                    key={note.id}
                    note={note}
                    editingNoteId={editingNoteId}
                    editData={editData}
                    onDeleteNote={onDeleteNote}
                    onToggleFavorite={onToggleFavorite}
                    onEditNote={onEditNote}
                    onChangeEditData={onChangeEditData}
                    onSaveEdit={onSaveEdit}
                    onCancelEdit={onCancelEdit}
                />
            ))}
        </ul>
    );
}