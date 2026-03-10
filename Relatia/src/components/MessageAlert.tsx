import { Messages } from 'primereact/messages';
import './MessageAlert.css';
import { useEffect, useRef } from 'react';

interface MessageAlertProps {
    description: string;
    severity: 'success' | 'info' | 'warn' | 'error';
}

export default function MessageAlert({ description, severity }: MessageAlertProps) {
    const messagesRef = useRef<Messages>(null);

    useEffect(() => {
        if (description) {
            messagesRef.current?.clear();
            messagesRef.current?.show([
                { severity, summary: severity.charAt(0).toUpperCase() + severity.slice(1), detail: description }
            ]);
        }
    }, [description, severity]);

    return (
        <Messages ref={messagesRef} className="custom-message-bg" />
    );
}
