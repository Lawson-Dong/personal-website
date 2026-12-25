import Link from 'next/link';
import { HomeRing } from '@/components/home-ring';
import { BandTime } from '@/components/band-time';
import { MusicCorner } from '@/components/music-corner';

export default function Home() {
  return (
    <main className="portal-home">
      <div className="home-top">
        <p className="eyebrow">A PERSONAL NOTEBOOK / UC SAN DIEGO</p>
        <span>ALGORITHMS · DATA · ROBOTICS</span>
      </div>
      <div className="home-intro">
        <h1>Between questions<br /><em>and the next experiment.</em></h1>
        <div>
          <p>I research AI algorithms and build data infrastructure for embodied AI.</p>
          <nav className="home-projects" aria-label="Featured projects">
            <Link href="/machine-learning-deep-learning-projects#waterpipe">WaterPipe AI <span aria-hidden="true">↗</span></Link>
            <Link href="/research#tailnet">TailNet <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </div>
      <BandTime />
      <MusicCorner />
      <HomeRing />
      <footer className="portal-footer" id="about">
        <span>LAWSON DONG / AN UNFINISHED NOTEBOOK</span>
        <Link href="/about">About the website</Link>
      </footer>
    </main>
  );
}
