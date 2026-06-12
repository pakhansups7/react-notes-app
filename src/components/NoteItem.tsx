import type { Note } from "../types/note";
import type { NoteFormData } from "./NoteForm";
import { formatDate } from "../utils/formatDate";

type NoteItemProps = {
    note: Note;
    editingNoteId: string | null;
    editData: NoteFormData;
    onDeleteNote: (noteId: string) => void;
    onToggleFavorite: (noteId: string) => void;
    onEditNote: (noteId: string) => void;
    onChangeEditData: (data: NoteFormData) => void;
    onSaveEdit: () => void;
    onCancelEdit: () => void;
};

export function NoteItem({ note, editingNoteId, editData, onDeleteNote, onToggleFavorite, onEditNote, onChangeEditData, onSaveEdit, onCancelEdit }: NoteItemProps) {
    return (
        <li className={note.isFavorite ? "note-item note-item--favorite" : "note-item"}>
            {editingNoteId === note.id ? (
                <label className="form-field">
                    Title
                    <input
                        value={editData.title}
                        onChange={(event) => onChangeEditData({
                            ...editData,
                            title: event.target.value,
                        })}
                    />
                </label>
            ) : (
                <h3>
                    {note.isFavorite ? "★ " : ""}
                    {note.title}
                </h3>
            )}

            {editingNoteId === note.id ? (
                <label className="form-field">
                    Content
                    <textarea
                        value={editData.content}
                        onChange={(event) => onChangeEditData({
                            ...editData,
                            content: event.target.value,
                        })}
                    />
                </label>
            ) : (
                <p>{note.content}</p>
            )}

            {editingNoteId === note.id ? (
                <label className="form-field">
                    Tags
                    <input
                        value={editData.tags}
                        placeholder="react, typescript, work"
                        onChange={(event) => onChangeEditData({
                            ...editData,
                            tags: event.target.value,
                        })}
                    />
                </label>
            ) : (
                <p>{note.tags.join(", ")}</p>
            )}

            <p>
                {formatDate(note.createdAt)}
            </p>

            <div className="note-actions">
                {editingNoteId === note.id ? (
                    <>
                        <button type="button" onClick={onSaveEdit}>
                            Save
                        </button>

                        <button type="button" onClick={onCancelEdit}>
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button type="button" onClick={() => onDeleteNote(note.id)}>
                            Delete
                        </button>

                        <button type="button" onClick={() => onToggleFavorite(note.id)}>
                            {note.isFavorite ? "Remove from favorite" : "Favorite"}
                        </button>

                        <button type="button" onClick={() => onEditNote(note.id)}>
                            Edit
                        </button>
                    </>
                )}
            </div>
        </li>
    );
}