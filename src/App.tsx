import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Container } from "react-bootstrap";
import { AddNote } from "./pages/AddNote";
import { v4 as uuidv4 } from "uuid";

import { useLocalStorage } from "./hooks/useLocalStorage";
import { useMemo } from "react";
import { NoteLayout } from "./Component/NoteLayout";
import { Note } from "./Component/Note";
import { EditNote } from "./Component/EditNote";

export type Note = {
  id: string;
} & NoteData;

export type NoteData = {
  title: string;
  markdown: string;
  tags: Tag[];
};

export type Tag = {
  id: string;
  label: string;
};

type RawNote = {
  id: string;
} & RawNoteData;

type RawNoteData = {
  title: string;
  markdown: string;
  tagIds: string[];
};

function App() {
  const [notes, setNotes] = useLocalStorage<RawNote[]>("NOTES", []);
  const [tags, setTags] = useLocalStorage<Tag[]>("TAGS", []);

  const notesWithTags: Note[] = useMemo(
    () =>
      notes.map((note) => {
        return {
          ...note,
          tags: tags.filter((t) => note.tagIds.includes(t.id)),
        };
      }),
    [notes, tags],
  );

  function onCreateNote(note: NoteData) {
    const rawNote: RawNote = {
      id: uuidv4(),
      title: note.title,
      markdown: note.markdown,
      tagIds: tags.map((tg) => tg.id),
    };

    setNotes((prev) => [...prev, rawNote]);
  }

  function addTag(tag: Tag) {
    setTags((prev) => [...prev, tag]);
  }

  return (
    <Container className="my-4">
      <Routes>
        <Route
          path="/"
          element={<Home notes={notesWithTags} availTags={tags} />}
        />
        <Route
          path="/new"
          element={
            <AddNote
              onSubmit={onCreateNote}
              onAddTag={addTag}
              availTags={tags}
            />
          }
        />
        <Route path="/:id" element={<NoteLayout notes={notesWithTags} />}>
          <Route index element={<Note />} />
          <Route path="edit" element={<EditNote onSubmit={onCreateNote}
            onAddTag={addTag}
            availTags={tags} />} />

        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  );
}

export default App;
