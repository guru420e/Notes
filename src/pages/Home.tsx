import { Button, Col, Form, Row, Stack } from "react-bootstrap";
import { NoteCard } from "../Component/Card";
import type { Note } from "../App";

type NotesProp = {
  notes : Note[]
}


export function Home({notes} : NotesProp) {

  return (
    <>
      <Row>
        <Col>
          <h1>Notes</h1>
        </Col>
        <Col>
          <Stack direction="horizontal" gap={2}>
            <Button type="button" variant="primary">Create</Button>
            <Button type="button" variant="outline-secondary">Edit Tags</Button>
          </Stack>
        </Col>
      </Row>
      <Form>
        <Row>
          <Col>
            <Form.Group controlId="title">
              <Form.Label>Title</Form.Label>
              <Form.Control required />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group controlId="tags">
              <Form.Label>Tags</Form.Label>
              <Form.Control required />
            </Form.Group>
          </Col>
        </Row>
      </Form>

      <Row className="my-4 gap-2">
        {
          notes.map((note)=>{
            return <NoteCard key = {note.id} note = {note}/>
          })
        }
      </Row>
    </>
  );
}
