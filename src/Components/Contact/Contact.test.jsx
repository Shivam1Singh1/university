import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';

const fillForm = async (user) => {
    await user.type(screen.getByLabelText(/your name/i), 'Ada Lovelace');
    await user.type(screen.getByLabelText(/your email/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '5551234567');
    await user.type(screen.getByLabelText(/your message/i), 'Tell me about admissions.');
};

const submit = (user) => user.click(screen.getByRole('button', { name: /submit now/i }));

describe('Contact form', () => {
    beforeEach(() => {
        vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', 'test-key');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
    });

    it('associates every field with a label', () => {
        render(<Contact />);

        expect(screen.getByLabelText(/your name/i)).toBeRequired();
        expect(screen.getByLabelText(/your email/i)).toHaveAttribute('type', 'email');
        expect(screen.getByLabelText(/phone number/i)).toHaveAttribute('type', 'tel');
        expect(screen.getByLabelText(/your message/i)).toBeRequired();
    });

    it('reports success and resets the form', async () => {
        const user = userEvent.setup();
        vi.stubGlobal(
            'fetch',
            vi.fn(() =>
                Promise.resolve({ ok: true, json: () => Promise.resolve({ success: true }) }),
            ),
        );

        render(<Contact />);
        await fillForm(user);
        await submit(user);

        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/successfully/i));
        expect(screen.getByLabelText(/your name/i)).toHaveValue('');
    });

    it('surfaces the API error message on failure', async () => {
        const user = userEvent.setup();
        vi.stubGlobal(
            'fetch',
            vi.fn(() =>
                Promise.resolve({
                    ok: false,
                    json: () => Promise.resolve({ success: false, message: 'Invalid access key' }),
                }),
            ),
        );

        render(<Contact />);
        await fillForm(user);
        await submit(user);

        await waitFor(() =>
            expect(screen.getByRole('status')).toHaveTextContent('Invalid access key'),
        );
    });

    it('recovers from a network failure instead of hanging on Sending', async () => {
        const user = userEvent.setup();
        vi.stubGlobal(
            'fetch',
            vi.fn(() => Promise.reject(new Error('offline'))),
        );

        render(<Contact />);
        await fillForm(user);
        await submit(user);

        await waitFor(() =>
            expect(screen.getByRole('status')).toHaveTextContent(/could not reach the server/i),
        );
        expect(screen.getByRole('button', { name: /submit now/i })).toBeEnabled();
    });

    it('warns instead of posting when the access key is missing', async () => {
        const user = userEvent.setup();
        vi.stubEnv('VITE_WEB3FORMS_ACCESS_KEY', '');
        const fetchMock = vi.fn();
        vi.stubGlobal('fetch', fetchMock);

        render(<Contact />);
        await fillForm(user);
        await submit(user);

        expect(screen.getByRole('status')).toHaveTextContent(/not configured/i);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('sends the access key with the submission', async () => {
        const user = userEvent.setup();
        const fetchMock = vi.fn(() =>
            Promise.resolve({ ok: true, json: () => Promise.resolve({ success: true }) }),
        );
        vi.stubGlobal('fetch', fetchMock);

        render(<Contact />);
        await fillForm(user);
        await submit(user);

        await waitFor(() => expect(fetchMock).toHaveBeenCalled());
        const body = fetchMock.mock.calls[0][1].body;
        expect(body.get('access_key')).toBe('test-key');
        expect(body.get('email')).toBe('ada@example.com');
    });
});
