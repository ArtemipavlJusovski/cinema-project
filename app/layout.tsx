import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/Header';
export const metadata:Metadata={title:'KINO — учебный кинотеатр',description:'Учебный проект бронирования кинобилетов'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ru"><body><Header/><div className="pt-16">{children}</div></body></html>}
