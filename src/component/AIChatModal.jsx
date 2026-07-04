import {Modal,Button,Form} from "react-bootstrap";

import {useState,useEffect} from "react";

import { askAI } from "../../api/aiApi";

import { toast } from "react-toastify";
import "../index.css"
function AIChatModal({show,onHide,profileId,candidateName
}) {

    const [question, setQuestion] =
        useState("");

    const [messages, setMessages] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    useEffect(() => {

        if (!profileId) return;

        const saved =
            JSON.parse(
                localStorage.getItem(
                    `ai-chat-profile-${profileId}`
                )
            );

        if (
            saved &&
            Date.now() - saved.timestamp <
            24 * 60 * 60 * 1000
        ) {

            setMessages(
                saved.messages
            );

        } else {

            localStorage.removeItem(
                `ai-chat-profile-${profileId}`
            );

            setMessages([]);
        }

    }, [profileId]);

    const saveMessages =
        (newMessages) => {

            localStorage.setItem(
                `ai-chat-profile-${profileId}`,
                JSON.stringify({
                    timestamp: Date.now(),
                    messages: newMessages
                })
            );
        };

    const sendMessage =
        async () => {

            if (!question.trim()) return;

            const userMessage = {
                sender: "user",
                text: question
            };

            const updatedMessages = [
                ...messages,
                userMessage
            ];

            setMessages(
                updatedMessages
            );

            setQuestion("");

            try {

                setLoading(true);

                const res =
                    await askAI(
                        profileId,
                        question
                    );

                const aiMessage = {
                    sender: "ai",
                    text:
                        res.data.answer
                };

                const finalMessages = [
                    ...updatedMessages,
                    aiMessage
                ];

                setMessages(
                    finalMessages
                );

                saveMessages(
                    finalMessages
                );

            } catch (error) {

                toast.error(
                    error.response?.data?.message ||
                    "AI Error"
                );

            } finally {

                setLoading(false);

            }

        };

    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    🤖 AI Candidate Assistant
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <p className="text-muted">
                    Chat with {candidateName}
                </p>

                <div
                    style={{
                        height: "450px",
                        overflowY: "auto"
                    }}
                >

                    {messages.map(
                        (msg, index) => (

                            <div
                                key={index}
                                className={`d-flex mb-3 ${msg.sender === "user"
                                        ? "justify-content-end"
                                        : "justify-content-start"
                                    }`}
                            >

                                <div
                                    className={`chat-bubble ${msg.sender === "user"
                                            ? "user-bubble"
                                            : "ai-bubble"
                                        }`}
                                >
                                    {msg.text}
                                </div>

                            </div>

                        )
                    )}

                    {loading && (
                        <p className="text-muted">
                            AI is thinking...
                        </p>
                    )}

                </div>

                <Form.Group className="mt-3">

                    <Form.Control
                        value={question}
                        placeholder="Ask about experience, projects, skills..."
                        onChange={(e) =>
                            setQuestion(
                                e.target.value
                            )
                        }
                        onKeyDown={(e) => {
                            if (
                                e.key === "Enter"
                            ) {
                                sendMessage();
                            }
                        }}
                    />

                </Form.Group>

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="primary"
                    onClick={sendMessage}
                >
                    Send
                </Button>

            </Modal.Footer>

        </Modal>
    );
}

export default AIChatModal;