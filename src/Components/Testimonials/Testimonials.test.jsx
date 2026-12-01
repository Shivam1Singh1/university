import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Testimonials from './Testimonials';
import { TESTIMONIALS } from '../../data/testimonials';

const track = () => document.querySelector('.slider ul');

describe('Testimonials carousel', () => {
    it('starts on the first slide with Previous disabled', () => {
        render(<Testimonials />);

        expect(track()).toHaveStyle({ transform: 'translateX(-0%)' });
        expect(screen.getByRole('button', { name: /previous testimonial/i })).toBeDisabled();
        expect(screen.getByRole('button', { name: /next testimonial/i })).toBeEnabled();
    });

    it('advances exactly one slide width per click', async () => {
        const user = userEvent.setup();
        render(<Testimonials />);

        await user.click(screen.getByRole('button', { name: /next testimonial/i }));
        expect(track()).toHaveStyle({ transform: 'translateX(-100%)' });

        await user.click(screen.getByRole('button', { name: /next testimonial/i }));
        expect(track()).toHaveStyle({ transform: 'translateX(-200%)' });
    });

    it('reaches the last slide and clamps there', async () => {
        const user = userEvent.setup();
        render(<Testimonials />);
        const next = screen.getByRole('button', { name: /next testimonial/i });

        for (let i = 0; i < TESTIMONIALS.length - 1; i += 1) {
            await user.click(next);
        }

        const lastOffset = (TESTIMONIALS.length - 1) * 100;
        expect(track()).toHaveStyle({ transform: `translateX(-${lastOffset}%)` });
        expect(next).toBeDisabled();
    });

    it('steps back to the first slide and clamps at zero', async () => {
        const user = userEvent.setup();
        render(<Testimonials />);

        await user.click(screen.getByRole('button', { name: /next testimonial/i }));
        await user.click(screen.getByRole('button', { name: /previous testimonial/i }));

        expect(track()).toHaveStyle({ transform: 'translateX(-0%)' });
        expect(screen.getByRole('button', { name: /previous testimonial/i })).toBeDisabled();
    });

    it('announces the active slide for screen readers', async () => {
        const user = userEvent.setup();
        render(<Testimonials />);

        expect(screen.getByRole('status')).toHaveTextContent(
            `Testimonial 1 of ${TESTIMONIALS.length}`,
        );

        await user.click(screen.getByRole('button', { name: /next testimonial/i }));
        expect(screen.getByRole('status')).toHaveTextContent(
            `Testimonial 2 of ${TESTIMONIALS.length}`,
        );
    });
});
