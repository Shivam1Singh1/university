import { describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';
import { NAV_LINKS } from '../../data/site';

const nav = () => document.querySelector('nav');
const menu = () => document.querySelector('nav ul');

const scrollTo = (y) => {
    window.scrollY = y;
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
};

describe('Navbar', () => {
    it('renders every nav link with a scroll target', () => {
        render(<Navbar />);

        NAV_LINKS.forEach(({ label, to }) => {
            expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', `#${to}`);
        });
    });

    it('makes links keyboard-reachable by giving them an href', () => {
        render(<Navbar />);

        // react-scroll renders a bare <a>; without href it is not focusable.
        screen.getAllByRole('link').forEach((link) => {
            expect(link).toHaveAttribute('href');
        });
    });

    it('turns sticky only after passing the scroll threshold', () => {
        render(<Navbar />);
        expect(nav()).not.toHaveClass('dark-nav');

        scrollTo(80);
        expect(nav()).toHaveClass('dark-nav');

        scrollTo(10);
        expect(nav()).not.toHaveClass('dark-nav');
    });

    it('toggles the mobile menu and exposes aria-expanded', async () => {
        const user = userEvent.setup();
        render(<Navbar />);

        const toggle = screen.getByRole('button', { name: /open navigation menu/i });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        expect(menu()).not.toHaveClass('show-mobile-menu');

        await user.click(toggle);
        expect(menu()).toHaveClass('show-mobile-menu');
        expect(screen.getByRole('button', { name: /close navigation menu/i })).toHaveAttribute(
            'aria-expanded',
            'true',
        );
    });

    it('closes the mobile menu after a link is chosen', async () => {
        const user = userEvent.setup();
        render(<Navbar />);

        await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
        expect(menu()).toHaveClass('show-mobile-menu');

        await user.click(screen.getByRole('link', { name: 'Campus' }));
        expect(menu()).not.toHaveClass('show-mobile-menu');
    });
});
