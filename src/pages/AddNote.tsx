import type { NoteData, Tag } from "../App";
import { NoteForm } from "../Component/NoteForm";

type NewNotePorps = {
  onSubmit : (obj : NoteData)=>void
  onAddTag : (obj : Tag)=>void,
  availTags : Tag[]
}
export function AddNote({onSubmit , onAddTag , availTags} : NewNotePorps) {
  return (
    <>
      <h1>Add a new Note</h1>
      <NoteForm onSubmit={onSubmit} onAddTag={onAddTag} availTags={ availTags} />
      
    </>
  );
}
