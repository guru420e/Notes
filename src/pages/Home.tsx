import {
  Button,
  Col,
  Form,
  Row,
  Stack,
} from "react-bootstrap";
import { NoteCard } from "../Component/Card";
import type { Note, Tag } from "../App";
import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import CreatableSelect from "react-select/creatable";
import type { MultiValue } from "react-select";

type NotesProp = {
  notes: Note[];
  availTags: Tag[];
};

type Option = {
  label: string;
  value: string;
};

export function Home({ notes, availTags }: NotesProp) {
  const [filteredTitle, setFilteredTitle] = useState("");
  const [currTags, setCurrTags] = useState<Tag[]>([]);

  const filteredNotes = notes.filter((note) => {
    const tagMatch = !currTags.length || compare(currTags, note);
    return note.title.includes(filteredTitle) && tagMatch;
  });

  function compare(currTags: Tag[], note: Note): boolean {
    const notesLabel = note.tags.map((t) => t.label);

    for (const tag of currTags) {
      if (!notesLabel.includes(tag.label)) return false;
    }
    return true;
  }

  function handleTags(tags: MultiValue<Option>) {
    setCurrTags(
      tags.map((tag) => {
        return { id: tag.value, label: tag.label };
      }),
    );
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setFilteredTitle(e.target.value);
  }

  return (
    <>
      <Row>
        <Col>
          <h1>Notes</h1>
        </Col>
        <Col xs="auto">
          <Stack direction="horizontal" gap={2}>
            <Link to="/new">
              <Button type="button" variant="primary">
                Create
              </Button>
            </Link>
            <Button type="button" variant="outline-secondary">
              Edit Tags
            </Button>
          </Stack>
        </Col>
      </Row>
      <Form>
        <Row>
          <Col>
            <Form.Group controlId="title">
              <Form.Label>Title</Form.Label>
              <Form.Control value={filteredTitle} onChange={handleChange} />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group controlId="tags">
              <Form.Label>Tags</Form.Label>
              <CreatableSelect
                onCreateOption={(label) => {
                  const newTag = {
                    id: uuidv4(),
                    label: label,
                  };
                  setCurrTags((prev) => [...prev, newTag]);
                }}
                value={currTags.map((tag) => {
                  return { label: tag.label, value: tag.id };
                })}
                options={availTags.map((tag) => {
                  return {
                    label: tag.label,
                    value: tag.id,
                  };
                })}
                onChange={handleTags}
                isMulti
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>

      <Row className="my-4 gap-2 flex">
        {filteredNotes.map((note) => {
          return <NoteCard key={note.id} note={note} />;
        })}
      </Row>
    </>
  );
}
