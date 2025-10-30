import { Badge, Card } from "react-bootstrap";
import type { Note } from "../App";
import { Link } from "react-router-dom";
import style from "../stylesModules/style.module.css"

type NoteProp = {
  note: Note;
};

export function NoteCard({ note }: NoteProp) {
  const tags = note.tags;
  return (
    <Card
      style={{ width: "18rem" }}
      as={Link}
      to={`/${note.id}`}
      className={`text-decoration-none ${style.card}`}
    >
      <Card.Body>
        <Card.Title>{note.title}</Card.Title>
        {tags.map((tag) => {
          return (
            <Badge key={tag.id} bg="primary" className="me-2">
              {tag.label}
            </Badge>
          );
        })}
      </Card.Body>
    </Card>
  );
}
