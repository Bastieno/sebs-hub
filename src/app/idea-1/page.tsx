import type { Metadata } from 'next'
import Jump from '@/components/site/Jump'
import { Details, Reviews, Write } from '@/components/site/FindUs'
import HoursPicker from '@/components/site/HoursPicker'
import { NeonSign } from '@/components/site/Neon'
import Photo from '@/components/site/Photo'
import PowerSwitch, { PowerOpening } from '@/components/site/Power'
import Supply from '@/components/site/Supply'
import { contact, hourly, included } from '@/content'
import { naira, whatsapp } from '@/lib/booking'
import '../site.css'
import './idea-1.css'

export const metadata: Metadata = {
  title: "Seb's Hub: co-working in Bodija, Ibadan, with light 24/7",
  description: `A co-working space on Awolowo Avenue, Bodija, Ibadan. Open 24 hours, with solar, grid and generator power. From ${naira(hourly)} an hour.`,
  alternates: { canonical: '/' },
}

export default function IdeaOne() {
  return (
    <div className="site one">
      <PowerOpening />
      <Jump />
      <header className="top">
        <a href="#top" className="logo" aria-label="Seb's Hub, back to the top" />
        <nav aria-label="Main">
          <a href="#room">The room</a>
          <a href="#hours">Hours and prices</a>
          <a href="#find">Find us</a>
        </nav>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="hero-view">
            <div className="hero-photo" role="img" aria-label="The front of Seb's Hub: a black building with large yellow letters">
              {/* eslint-disable @next/next/no-img-element */}
              <img className="day" alt="" src="/photos/hero-day-2000.webp" srcSet="/photos/hero-day-1000.webp 1000w, /photos/hero-day-2000.webp 2000w" sizes="(max-width: 760px) 180vw, 100vw" />
              <img className="night" alt="" src="/photos/hero-night-2000.webp" srcSet="/photos/hero-night-1000.webp 1000w, /photos/hero-night-2000.webp 2000w" sizes="(max-width: 760px) 180vw, 100vw" />
              {/* eslint-enable @next/next/no-img-element */}
            </div>
            <PowerSwitch />
          </div>
          <div className="hero-text">
            <h1>
              <span className="when-off">They’ve taken light.<br />Not here.</span>
              <span className="when-on">A desk in Bodija,<br />any hour.</span>
            </h1>
            <p>
              Seb’s Hub is a <span className="whitespace-nowrap">co-working</span> space in Bodija, Ibadan, with light 24&nbsp;hours&nbsp;a&nbsp;day.
              From {naira(hourly)}&nbsp;an&nbsp;hour.
            </p>
            <div className="hero-actions">
              <a className="button" href="#hours">Pick your hours</a>
              <a href={contact.map} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </div>
        </section>

        <section className="inside">
          <h2>Inside, nobody looked up.</h2>
          <p>
            Seb’s Hub came out of a frustration: being ready to do good work, and having no light,
            no space or no peace to do it in.
          </p>
          <div className="inside-wide">
            <Photo name="table-side" alt="Two people working on laptops at the big table, under the neon sign" />
          </div>
        </section>

        <section className="keep">
          <div>
            <h2>Three ways to keep light</h2>
            <p>We have solar, the grid and a generator. Take one away and see what happens.</p>
          </div>
          <Supply />
        </section>

        <section id="room" tabIndex={-1} className="room">
          <h2>Where will you sit?</h2>
          <div className="seats" tabIndex={0} role="group" aria-label="Photos of the room. Scroll sideways to see them all.">
            <figure>
              <Photo name="window-bar" alt="A person at the window bar, with the moon sculpture on the wall behind" sizes="(max-width: 760px) 84vw, 62vw" />
              <figcaption><b>The window bar</b> Daylight on one side, the moon on the other.</figcaption>
            </figure>
            <figure>
              <Photo name="long-view" alt="A person working alone at the big black table, seen through a doorway" sizes="(max-width: 760px) 84vw, 62vw" />
              <figcaption><b>The big table</b> Right under the sign.</figcaption>
            </figure>
            <figure>
              <Photo name="armchair" alt="A person in a deep grey armchair with headphones on" sizes="(max-width: 760px) 84vw, 62vw" />
              <figcaption><b>The armchair</b> Bring headphones.</figcaption>
            </figure>
            <figure>
              <Photo name="orange-sofa" alt="Two people by the orange sofa in the lounge, in front of a wall covered in black marker drawings" sizes="(max-width: 760px) 84vw, 62vw" />
              <figcaption><b>The orange sofa</b> For when you’ve done enough.</figcaption>
            </figure>
          </div>
          <p className="room-more">
            There are private offices too, and a projector for trainings and meetings.{' '}
            <a href={whatsapp("Hello Seb's Hub, I'd like to ask about a private office or a group booking.")} target="_blank" rel="noopener noreferrer">
              Ask about offices and groups
            </a>
          </p>
        </section>

        <section id="hours" tabIndex={-1} className="hours">
          <h2>When do you want to work?</h2>
          <p>Choose your hours and we’ll find the cheapest way to pay for them.</p>
          <HoursPicker />
          <p className="included">Everything comes with {included.slice(0, -1).join(', ')} and {included.at(-1)}.</p>
        </section>

        <section className="said"><Reviews /></section>

        <section id="find" tabIndex={-1} className="find">
          <h2>Look for the yellow letters</h2>
          <div className="find-grid">
            <Details />
            <Write />
          </div>
        </section>

        <section className="end">
          <div className="end-sign"><NeonSign /></div>
          <div className="end-row">
            <p>This one is real. It’s on the wall behind the big table.</p>
            <a className="button" href="#hours">Pick your hours</a>
          </div>
        </section>
      </main>
    </div>
  )
}
