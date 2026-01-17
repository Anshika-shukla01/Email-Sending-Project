import { apiFetch } from './client';

export function sendEmail(
    subject: string,
    message: string
) {
    const token = localStorage.getItem('token');

    return apiFetch('/send-email', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ subject, 
            recipients: ['owner@email.com'],
            body: message })
    });
}
 export function getSentEmails(){
    return apiFetch('/emails', {
        method: 'GET'
    });
 }