import { Navigate, Outlet, useOutletContext, useParams } from "react-router-dom";
import type { Note } from "../App";
type NoteLayoutProps = {
  notes: Note[];
};

export function NoteLayout({ notes }: NoteLayoutProps) {
  const { id } = useParams();

  const note = notes.find((no) => no.id === id);
  if (!note) return <Navigate to="/" />;
  return <Outlet context={note}/>;
}



export function useNote(){
  return useOutletContext<Note>();
}

