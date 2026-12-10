import { Bangers, Caveat, IBM_Plex_Mono, Inter, Newsreader, Saira, Space_Grotesk } from 'next/font/google';

const sans = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' });
const display = Bangers({ subsets: ['latin'], weight: '400', variable: '--f-display', display: 'swap' });
const hand = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--f-hand', display: 'swap' });
const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--f-serif', display: 'swap' });
// the 2027 "Woven in Douala" hero and bar: Inter for text and the heavy title, condensed Saira for the edition tag
const inter = Inter({ subsets: ['latin'], axes: ['opsz'], variable: '--f-inter', display: 'swap' });
const tag = Saira({ subsets: ['latin'], axes: ['wdth'], variable: '--f-tag', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono', display: 'swap' });

export const FONT_CLASSES = [sans, display, hand, serif, mono, inter, tag].map((font) => font.variable).join(' ');

export const BOOT = `try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('pycon:theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t}catch(e){}`;
