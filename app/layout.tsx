import type { Metadata } from 'next';
import { profile } from '../profile';
import './globals.css';
export const metadata: Metadata = {title: `${profile.name} | Portafolio profesional`, description:'Portafolio de Ingeniería Informática, desarrollo de software y soluciones digitales.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es" suppressHydrationWarning><body>{children}</body></html>}
