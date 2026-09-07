import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Optix Global — Consulting Workspace',description:'Le pilotage opérationnel et consulting d’Optix Global.',robots:{index:false,follow:false}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="fr"><body>{children}</body></html>}
