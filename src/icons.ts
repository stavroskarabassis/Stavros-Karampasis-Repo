const svg = (d: string) =>
  `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">${d}</svg>`;

export const icons = {
  email: svg('<path d="M2.5 4.5h15v11h-15z"/><path d="m3 5 7 6 7-6"/>'),
  linkedin: svg('<path d="M2.5 2.5h15v15h-15z"/><path d="M6.2 9v5M6.2 6v.1M9.6 14V9M9.6 11.2c0-1.4.9-2.2 2.1-2.2s2.1.8 2.1 2.2V14"/>'),
  github: svg('<path d="M7.5 17.5v-2.6c-3 .7-3.6-1.4-4.5-1.9M12.5 17.5v-3c0-.8-.2-1.3-.6-1.7 2.4-.3 4.1-1.4 4.1-4.4 0-1.1-.4-2-1-2.7.1-.5.2-1.500-.2-2.700-1 0-2 .6-2.700 1.100a9 9 0 0 0-4.200 0C7.200 3.600 6.200 3 5.200 3c-.4 1.200-.3 2.200-.2 2.700-.6.700-1 1.600-1 2.700 0 3 1.700 4.100 4.100 4.400-.4.4-.6.9-.6 1.700"/>'),
  x: svg('<path d="M3 3h3.200L17 17h-3.200zM16.500 3l-5.600 6.200M9 11.200 3.500 17"/>'),
  left: svg('<path d="M16 10H4M8.500 5.500 4 10l4.500 4.500"/>'),
  right: svg('<path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500"/>'),
  close: svg('<path d="m4.500 4.500 11 11M15.500 4.500l-11 11"/>'),
};
