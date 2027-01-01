import type { Metadata } from 'next'
import { Details, Reviews, Write } from '@/components/site/FindUs'
import HoursPicker from '@/components/site/HoursPicker'
import Jump from '@/components/site/Jump'
import Photo from '@/components/site/Photo'
import { LightingSign, SectionWord, SignMenu } from '@/components/site/Sign'
import { hourly, included } from '@/content'
import { naira, whatsapp } from '@/lib/booking'
import '../site.css'
import './idea-2.css'

export const metadata: Metadata = {
  title: "Seb's Hub: this must be the place. Co-working in Bodija, Ibadan",
  description: `A co-working space on Awolowo Avenue, Bodija, Ibadan. Open 24 hours, with solar, grid and generator power. From ${naira(hourly)} an hour.`,
  alternates: { canonical: '/' },
}

const seats = [
  { name: 'window-bar', title: 'window bar', note: 'Daylight on one side, the moon on the other.', alt: 'A person at the window bar, with the moon sculpture on the wall behind' },
  { name: 'long-view', title: 'big table', note: 'Right under the sign.', alt: 'A person working alone at the big black table, seen through a doorway' },
  { name: 'armchair', title: 'armchair', note: 'Bring headphones.', alt: 'A person in a deep grey armchair with headphones on' },
  { name: 'orange-sofa', title: 'orange sofa', note: 'For when you’ve done enough.', alt: 'Two people by the orange sofa in the lounge, in front of a wall covered in black marker drawings' },
] as const

export default function IdeaTwo() {
  return (
    <div className="site two">
      <Jump />
      <section className="wall open" id="top" tabIndex={-1}>
        <span className="logo" role="img" aria-label="Seb's Hub" />
        <LightingSign heading />
        <div className="open-row">
          <p>
            Seb’s Hub is a <span className="whitespace-nowrap">co-working</span> space in Bodija, Ibadan, with light and Wi-Fi 24&nbsp;hours&nbsp;a&nbsp;day.
            From {naira(hourly)} an hour.
          </p>
          <a className="button" href="#be">Pick your hours</a>
        </div>
      </section>

      <header className="bar">
        <SignMenu />
        <a className="bar-book" href="#be">Hours and prices</a>
      </header>

      <main>
        <section id="this" tabIndex={-1} className="line">
          <div className="pair">
            <SectionWord word="THIS" />
            <div>
              <h2><span className="sr-only">This </span>is the black building with the yellow letters.</h2>
              <p>
                It came out of a frustration: being ready to do good work, and having no light,
                no space or no peace to do it in.
              </p>
            </div>
          </div>
          <div className="bleed">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/front-day-2000.webp" srcSet="/photos/front-day-1000.webp 1000w, /photos/front-day-2000.webp 2000w" sizes="100vw" width={2000} height={1333} loading="lazy" alt="The front of Seb's Hub: a black building with large yellow letters on the roof" />
          </div>
        </section>

        <section id="must" tabIndex={-1} className="line">
          <div className="pair">
            <SectionWord word="MUST" />
            <div>
              <h2><span className="sr-only">It must </span>have light. So there are three ways to get it.</h2>
              <ol className="supplies">
                <li>Solar</li>
                <li>The grid</li>
                <li>A generator</li>
              </ol>
              <p>If one goes, two are left. Light is on 24 hours a day.</p>
            </div>
          </div>
          <div className="bleed">
            <Photo name="table-side" alt="Two people working on laptops at the big table, under the neon sign" />
          </div>
        </section>

        <section id="be" tabIndex={-1} className="line">
          <div className="pair">
            <SectionWord word="BE" />
            <div>
              <h2><span className="sr-only">Be </span>here at 9am. Or at 2am.</h2>
              <p>Choose your hours and we’ll find the cheapest way to pay for them.</p>
              <div className="full">
                <HoursPicker />
                <p className="included">Everything comes with {included.slice(0, -1).join(', ')} and {included.at(-1)}.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="the" tabIndex={-1} className="line">
          <div className="pair">
            <SectionWord word="THE" />
            <div className="seat-list">
              <h2 className="sr-only">The room</h2>
              {seats.map((s) => (
                <figure key={s.name}>
                  <h3><span className="sr-only">The&nbsp;</span>{s.title}</h3>
                  <Photo name={s.name} alt={s.alt} sizes="(max-width: 760px) 100vw, 60vw" />
                  <figcaption>{s.note}</figcaption>
                </figure>
              ))}
              <div>
                <h3><span className="sr-only">The&nbsp;</span>private offices</h3>
                <p>
                  For calls, teams and trainings, with a projector.{' '}
                  <a href={whatsapp("Hello Seb's Hub, I'd like to ask about a private office or a group booking.")} target="_blank" rel="noopener noreferrer">
                    Ask about offices and groups
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="place" tabIndex={-1} className="line">
          <div className="pair">
            <SectionWord word="PLACE" />
            <div>
              <h2><span className="sr-only">The place </span>is No. 32, Awolowo Avenue.</h2>
              <div className="place-details"><Details /></div>
              <Write />
            </div>
          </div>
          <div className="full said"><Reviews /></div>
        </section>
      </main>

      <section className="wall close">
        <LightingSign />
        <div className="open-row">
          <p>This sign is real. It’s on the wall behind the big table.</p>
          <a className="button" href="#be">Pick your hours</a>
        </div>
      </section>
    </div>
  )
}
