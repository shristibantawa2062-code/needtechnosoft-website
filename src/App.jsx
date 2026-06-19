import './App.css';
import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Ticker } from './components/Ticker';
import { Services } from './components/Services';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useFadeIn } from './hooks/useFadeIn';

export default function App() {
    const [active, setActive] = useState('Home');
    useFadeIn();

    return (
        <>
            <Navbar active={active} setActive={setActive} />
            <main>
                <Home />
                <Ticker />
                <Services />
                <About />
                <Portfolio />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
