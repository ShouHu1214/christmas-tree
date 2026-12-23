const paths = {
  music: 'M9 17V5l11-2v12M9 8l11-2M9 17a3.5 2.8 0 1 1-7 1 3.5 2.8 0 1 1 7-1ZM20 15a3.5 2.8 0 1 1-7 1 3.5 2.8 0 1 1 7-1Z',
  play: 'M7 4l13 8-13 8Z',
  pause: 'M8 5v14M16 5v14',
  speaker: 'M3 9h4l5-4v14l-5-4H3ZM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12',
  star: 'M12 2l3.03 6.16 6.8.98-4.92 4.8L18.07 21 12 17.65 5.93 21l1.16-7.06-4.92-4.8 6.8-.98L12 2Z',
  heart: 'M12 21 3.8 12.8C-2 6.8 6.5-.6 12 6c5.5-6.6 14 0.8 8.2 6.8Z',
  gift: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c-1-5-3.1-6.9-5-5-2.4 2.3 1 5 5 5s7.4-2.7 5-5c-1.9-1.9-4 .1-5 5Z',
  forms: 'M12 2 6 11h12L12 2ZM10 18a3.8 3.8 0 1 0-7.6 0 3.8 3.8 0 1 0 7.6 0ZM14 14h7.5v7.5H14Z',
  tree: 'M12 1 6 9h3l-5 6h4l-5 5h18l-5-5h4l-5-6h3L12 1Zm0 19v3',
  tune: 'M3 6h10m4 0h4M3 12h4m4 0h10M3 18h10m4 0h4M13 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0M13 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
  hand: 'M6.5 13.5V5.7a1.6 1.6 0 0 1 3.2 0v5.1-7.2a1.6 1.6 0 0 1 3.2 0v7-6a1.6 1.6 0 0 1 3.2 0v6.5-4a1.6 1.6 0 0 1 3.2 0v8c0 7-8.2 9-12.1 4.4L2.8 14a1.7 1.7 0 0 1 2.5-2.2l1.2 1.7Z',
  record: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z',
  photo: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 5M14 8a1.3 1.3 0 1 1-2.6 0A1.3 1.3 0 0 1 14 8Z',
  magic: 'M10 4c.8 6 2.2 7.6 8 9-5.8 1-7.2 2.5-8 9-1-6.5-2.5-8-8-9 5.5-1.4 7-3 8-9ZM18 2v6m-3-3h6m-2 12v4m-2-2h4',
  reset: 'M3.5 10a8.5 8.5 0 1 1 .8 6M3.5 4v6H10',
  close: 'M5 5l14 14M5 19 19 5',
  plus: 'M12 4v16M4 12h16',
  down: 'M5 9l7 7 7-7',
  up: 'M5 15l7-7 7 7',
}
export function Icon({ name, size = 20 }: {name: keyof typeof paths; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
