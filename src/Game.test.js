import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import Game from './Game';

test('plays a winning game and returns to the starting board', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    const previousActEnvironment = globalThis.IS_REACT_ACT_ENVIRONMENT;
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;

    try {
        act(() => root.render(<Game />));
        const squares = container.querySelectorAll('.square');
        const status = container.querySelector('.game-info > div');
        expect(squares).toHaveLength(9);
        const startingPlayer = status.textContent.slice(-1);
        expect(startingPlayer).toMatch(/^[XO]$/);

        for (const index of [0, 3, 1, 4, 2]) {
            act(() => squares[index].click());
        }

        expect(status.textContent).toBe(`Winner: ${startingPlayer}`);
        expect(squares[2].textContent).toBe(startingPlayer);

        const startButton = container.querySelector('.game-info li button');
        expect(startButton.textContent).toBe('Go to game start');
        act(() => startButton.click());
        expect(Array.from(squares, square => square.textContent)).toEqual(Array(9).fill(''));
    } finally {
        act(() => root.unmount());
        globalThis.IS_REACT_ACT_ENVIRONMENT = previousActEnvironment;
        container.remove();
    }
});
