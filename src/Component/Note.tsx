import { Badge, Button, Col, Row, Stack } from "react-bootstrap";
import { useNote } from "./NoteLayout";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

export function Note() {
  const note = useNote();

  return (
    <>
      <Row className="align-items-center mb-4">
        <Col>
          <h1>{note.title}</h1>
          {note.tags.length && (
            <Stack direction="horizontal" gap={1} className="flex-wrap">
              {note.tags.map((tag) => (
                <Badge key={tag.id} bg="primary">{tag.label}</Badge>
              ))}
            </Stack>
          )}
        </Col>

        <Col xs="auto">
          <Stack direction="horizontal" gap={2}>
            <Link to="..">
              <Button type="button" variant="primary">
                Back
              </Button>
            </Link>
            <Link to="/new">
              <Button type="button" variant="outline-danger">
                Delete
              </Button>
            </Link>
            <Link to={`/${note.id}/edit`}>
            <Button type="button" variant="outline-secondary">
              Edit Tags
            </Button>
            </Link>
          </Stack>
        </Col>
      </Row>
      <Row>
          <ReactMarkdown>
            {
              note.markdown
            }
          </ReactMarkdown>

      </Row>
    </>
  );
}
