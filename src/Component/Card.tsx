import { Badge, Card } from "react-bootstrap";
import type { Note } from "../App";

type NoteProp = {
    note: Note
}

export function NoteCard({ note }: NoteProp) {
    const tags = note.tags
    return (
        <Card style={{ width: '18rem' }}>
            <Card.Body>
                <Card.Title>{note.title}</Card.Title>
                <Card.Text>
                    {
                        note.markdown
                    }
                </Card.Text>
                {
                    tags.map(tag => {
                        return <Badge key={tag.id} bg="primary" className="me-2">
                            {
                                tag.label
                            }
                        </Badge>
                    })
                }

            </Card.Body>
        </Card>
    )
}