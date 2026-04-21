import { useEffect, useState } from 'react';
import PublicLayout from '../layouts/PublicLayout';
import Hero from '../components/landing/Hero';
import About from '../components/landing/About';
import Events from '../components/landing/Events';
import Team from '../components/landing/Team';
import Gallery from '../components/landing/Gallery';
import Contact from '../components/landing/Contact';
import api from '../api/client';

export default function Landing() {
    const [counters, setCounters] = useState([]);
    const [events,   setEvents]   = useState([]);
    const [team,     setTeam]     = useState([]);
    const [gallery,  setGallery]  = useState([]);

    useEffect(() => {
        api.get('/public/counters').then(r => setCounters(r.data.data ?? [])).catch(() => {});
        api.get('/public/events').then(r => setEvents(r.data.data ?? [])).catch(() => {});
        api.get('/public/team').then(r => setTeam(r.data.data ?? [])).catch(() => {});
        api.get('/public/gallery').then(r => setGallery(r.data.data ?? [])).catch(() => {});
    }, []);

    return (
        <PublicLayout>
            <Hero counters={counters} />
            <About />
            <Events events={events} />
            {team.length > 0 && <Team members={team} />}
            <Gallery items={gallery} />
            <Contact />
        </PublicLayout>
    );
}
