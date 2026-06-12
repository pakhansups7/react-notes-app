import {useState, type FormEvent, type ChangeEvent} from "react";

export type NoteFormData = {
    title: string;
    content: string;
    tags: string;
}

type NoteFormProps = {
    onAddNote: (data: NoteFormData) => void;
}

export function NoteForm({ onAddNote }: NoteFormProps) {
    const [noteData, setNoteData] = useState<NoteFormData>({
        title: "",
        content: "",
        tags: "",
    });

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = event.target;
        setNoteData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (noteData.title.trim() === "" || noteData.content.trim() === "") {
            return;
        }
        onAddNote(noteData);

        setNoteData({
            title: "",
            content: "",
            tags: "",
        });
    }

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <label className="form-field">
                Title
                <input
                    name="title"
                    value={noteData.title}
                    onChange={handleChange}
                    placeholder="Enter note title"
                />
            </label>

            <label className="form-field">
                Content
                <textarea
                    name="content"
                    value={noteData.content}
                    onChange={handleChange}
                    placeholder="Enter note content"
                />
            </label>

            <label className="form-field">
                Tags
                <input
                    name="tags"
                    value={noteData.tags}
                    onChange={handleChange}
                    placeholder="react, typescript, work"
                />
            </label>

            <button className="primary-button" type="submit">Add note</button>
        </form>
    );
}