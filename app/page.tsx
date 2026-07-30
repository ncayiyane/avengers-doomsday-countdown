import { Hero } from '@/components/sections/hero';
import { Trailers } from '@/components/sections/trailers';
import { News } from '@/components/sections/news';
import { Timeline } from '@/components/sections/timeline';
import { Cast } from '@/components/sections/cast';
import { WatchOrder } from '@/components/sections/watch-order';
import { DoctorDoom } from '@/components/sections/doctor-doom';
import { Multiverse } from '@/components/sections/multiverse';
import { CharacterDatabase } from '@/components/sections/character-database';
import { FAQ } from '@/components/sections/faq';
import { Extras } from '@/components/sections/extras';
import { FanFeatures } from '@/components/sections/fan-features';
import { Confetti } from '@/components/confetti';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main>
      <Confetti />
      <Hero />
      <Trailers />
      <News />
      <Timeline />
      <Cast />
      <WatchOrder />
      <DoctorDoom />
      <Multiverse />
      <CharacterDatabase />
      <FAQ />
      <Extras />
      <FanFeatures />
      <Footer />
    </main>
  );
}
