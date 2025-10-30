import { useRef, useState, type FormEvent } from "react";
import { Button, Col, Form, Row, Stack } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import CreatableSelect from "react-select/creatable";
import type { NoteData, Tag } from "../App";
import type { MultiValue } from "react-select";
import { v4 as uuidv4 } from "uuid";

type Option = {
    label: string;
    value: string;
};

type EditNoteProps = {
    onSubmit: (obj: NoteData) => void;
    onAddTag: (obj: Tag) => void;
    availTags: Tag[];
};

export function EditNote({ onSubmit, onAddTag, availTags }: EditNoteProps) {
    const titleRef = useRef<HTMLInputElement>(null);
    const markupRef = useRef<HTMLTextAreaElement>(null);
    const [currTags, setCurrTags] = useState<Tag[]>([]);
    const navigate = useNavigate();

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        onSubmit({
            title: titleRef.current!.value,
            markdown: markupRef.current!.value,
            tags: currTags,
        });

        navigate("/");
    }

    function handleTags(tags: MultiValue<Option>) {
        setCurrTags(
            tags.map((tag) => {
                return { id: tag.value, label: tag.label };
            }),
        );
    }

    return (
        <>
            <Form onSubmit={handleSubmit}>
                <Stack gap={4}>
                    <Row>
                        <Col>
                            <Form.Group controlId="title">
                                <Form.Label>Title</Form.Label>
                                <Form.Control ref={titleRef} required />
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
                                        onAddTag(newTag);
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
                    <Row>
                        <Col>
                            <Form.Group controlId="note_body">
                                <Form.Label>Note</Form.Label>
                                <Form.Control
                                    ref={markupRef}
                                    required
                                    as="textarea"
                                    rows={10}
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    <Stack direction="horizontal" gap={2} className="justify-content-end">
                        <Button type="submit" variant="primary">
                            Add
                        </Button>
                        <Link to="/">
                            <Button type="button" variant="outline-secondary">
                                Cancel
                            </Button>
                        </Link>
                    </Stack>
                </Stack>
            </Form>
        </>
    );
}
