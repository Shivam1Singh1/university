import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Video from './Video';

const overlay = () => document.querySelector('.video-player');
const player = () => document.querySelector('video');

describe('Video overlay', () => {
    it('stays hidden and paused while closed', () => {
        render(<Video playState={false} setPlayState={vi.fn()} />);

        expect(overlay()).toHaveClass('hide');
        expect(overlay()).toHaveAttribute('aria-hidden', 'true');
        expect(window.HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    });

    it('does not download the clip until opened', () => {
        render(<Video playState={false} setPlayState={vi.fn()} />);
        expect(player()).toHaveAttribute('preload', 'none');
    });

    it('plays from the start when opened', () => {
        const { rerender } = render(<Video playState={false} setPlayState={vi.fn()} />);
        rerender(<Video playState setPlayState={vi.fn()} />);

        expect(overlay()).not.toHaveClass('hide');
        expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
        expect(player().currentTime).toBe(0);
    });

    it('pauses and rewinds when closed again', () => {
        const { rerender } = render(<Video playState setPlayState={vi.fn()} />);
        rerender(<Video playState={false} setPlayState={vi.fn()} />);

        expect(window.HTMLMediaElement.prototype.pause).toHaveBeenCalled();
        expect(player().currentTime).toBe(0);
    });

    it('closes on Escape', async () => {
        const user = userEvent.setup();
        const setPlayState = vi.fn();
        render(<Video playState setPlayState={setPlayState} />);

        await user.keyboard('{Escape}');
        expect(setPlayState).toHaveBeenCalledWith(false);
    });

    it('ignores Escape while closed', async () => {
        const user = userEvent.setup();
        const setPlayState = vi.fn();
        render(<Video playState={false} setPlayState={setPlayState} />);

        await user.keyboard('{Escape}');
        expect(setPlayState).not.toHaveBeenCalled();
    });

    it('closes from the close button but not from a click inside the dialog', async () => {
        const user = userEvent.setup();
        const setPlayState = vi.fn();
        render(<Video playState setPlayState={setPlayState} />);

        await user.click(player());
        expect(setPlayState).not.toHaveBeenCalled();

        await user.click(screen.getByRole('button', { name: /close video/i }));
        expect(setPlayState).toHaveBeenCalledWith(false);
    });

    it('moves focus to the close button when opened', () => {
        const { rerender } = render(<Video playState={false} setPlayState={vi.fn()} />);
        rerender(<Video playState setPlayState={vi.fn()} />);

        expect(screen.getByRole('button', { name: /close video/i })).toHaveFocus();
    });
});
