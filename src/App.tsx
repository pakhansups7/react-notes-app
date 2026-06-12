import { useState, useEffect } from "react";
import type { Note } from "./types/note";
import { NoteForm, type NoteFormData } from "./components/NoteForm";
import { NoteList } from "./components/NoteList";
import { parseTags } from "./utils/parseTags";
import "./App.css"

const NOTES_STORAGE_KEY = 'notes';

function App() {
    const [notes, setNotes] = useState<Note[]>(() => {
        const notesArr = localStorage.getItem(NOTES_STORAGE_KEY);

        if (notesArr === null) {
            return [];
        }

        try {
            const parsedNotes = JSON.parse(notesArr);

            if (Array.isArray(parsedNotes)) {
                return parsedNotes;
            }

            return [];
        } catch {
            return [];
        }
    }); // сами заметки
    const [searchQuery, setSearchQuery] = useState(""); // что написано в поиске
    const [selectedTag, setSelectedTag] = useState<string>("all"); // какой тег выбран
    const [editingNoteId, setEditingNoteId] = useState<null | string>(null); //какую заметку редактируем
    const [editData, setEditData] = useState<NoteFormData>({
        title: "",
        content: "",
        tags: "",
    });  // что сейчас написано в форме редактирования

    useEffect(() => {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    }, [notes]);

    function handleAddNote(noteData: NoteFormData) {
        const newNote: Note = {
            id: crypto.randomUUID(),
            title: noteData.title,
            content: noteData.content,
            tags: parseTags(noteData.tags),
            isFavorite: false,
            createdAt: new Date().toISOString(),
        };
        setNotes((prevNotes) => [...prevNotes, newNote]);
    }

    function handleDeleteNote(noteId: string) {
        setNotes((prevNotes) =>
            prevNotes.filter((note) => note.id !== noteId))
    }

    function handleToggleFavorite(noteId: string) {
        setNotes((prevNotes) =>
            prevNotes.map((note) => {
                if (note.id === noteId) {
                    return {
                        ...note,
                        isFavorite: !note.isFavorite,
                    };
                }
                return note;
            }))
    }

    function handleStartEdit(noteId: string) {
        const noteToEdit = notes.find((note) => note.id === noteId);

        if (!noteToEdit) {
            return;
        }

        setEditingNoteId(noteId);
        setEditData({
            title: noteToEdit.title,
            content: noteToEdit.content,
            tags: noteToEdit.tags.join(", ")
        });
    }

    function handleChangeEditData(newEditData: NoteFormData) {
        setEditData(newEditData);
    }

    function handleSaveEdit() {
        if (editingNoteId === null) {
            return;
        }

        if (editData.title.trim() === "" || editData.content.trim() === "") {
            return;
        }

        setNotes((prevNotes) =>
            prevNotes.map((note) => {
                if (note.id === editingNoteId) {
                    return {
                        ...note,
                        title: editData.title,
                        content: editData.content,
                        tags: parseTags(editData.tags),
                    };
                }

                return note;
            })
        );

        setEditingNoteId(null);
        setEditData({
            title: "",
            content: "",
            tags: "",
        });
    }

    function handleCancelEdit() {
        setEditingNoteId(null);
        setEditData({
            title: "",
            content: "",
            tags: "",
        });
    }

    const tags = notes.flatMap((note) => note.tags);
    const allTags = Array.from(new Set(tags));

    // это защита от edge case. "Если выбранный тег больше не существует, автоматически сбросить фильтр на "all""
    // useEffect(() => {
    //         const tags = notes.flatMap((note) => note.tags);
    //         const allTags = Array.from(new Set(tags));
    //
    //         if (selectedTag !== "all" && !allTags.includes(selectedTag)) {
    //             setSelectedTag("all");
    //         }
    //     }, [notes, selectedTag]);

    const filteredNotes = notes.filter((note) => {
        const matchNoteTitle = note.title.toLowerCase().trim().includes(searchQuery.toLowerCase());
        const matchNoteContent = note.content.toLowerCase().trim().includes(searchQuery.toLowerCase());

        const matchesSearch = matchNoteTitle || matchNoteContent;
        const matchesTags = selectedTag === "all" || note.tags.includes(selectedTag);

        return matchesSearch && matchesTags;
    });

    return (
        <div className="app">
            <h1 className="app-title">Notes App</h1>
            <NoteForm
                onAddNote={handleAddNote}
            />

            <div className="controls">
                <input
                    type="text"
                    placeholder="Search notes..."
                    value={searchQuery}
                    onChange={event => setSearchQuery(event.target.value)}
                />

                <select
                    className="tag-select"
                    value={selectedTag}
                    onChange={(event) => setSelectedTag(event.target.value)}
                >
                    <option value="all">All</option>
                    {allTags.map((tag) => (
                        <option key={tag} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>
            </div>

            {notes.length === 0 ? (
                <p className="empty-message">No notes yet. Add your first note.</p>
            ) : filteredNotes.length === 0 ? (
                <p className="empty-message">No notes found.</p>
            ) : (
                <NoteList
                    notes={filteredNotes}
                    editingNoteId={editingNoteId}
                    editData={editData}
                    onDeleteNote={handleDeleteNote}
                    onToggleFavorite={handleToggleFavorite}
                    onEditNote={handleStartEdit}
                    onChangeEditData={handleChangeEditData}
                    onCancelEdit={handleCancelEdit}
                    onSaveEdit={handleSaveEdit}
                />
            )}
        </div>
    );
}

export default App;