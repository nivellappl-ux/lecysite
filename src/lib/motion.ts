/**
 * Curvas e opções de viewport partilhadas pelas animações Framer Motion
 * (trazidas do projeto legacy-payment).
 */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];

export const viewportOnce = { once: true, amount: 0.2, margin: "0px 0px -80px 0px" } as const;
