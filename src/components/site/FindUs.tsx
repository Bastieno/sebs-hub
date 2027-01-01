import { contact, reviews } from '@/content'
import ContactForm from './ContactForm'

export function Details() {
  return (
    <dl className="details">
      <div>
        <dt>Address</dt>
        <dd>
          {contact.address}
          <br />
          <a href={contact.map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </dd>
      </div>
      <div>
        <dt>Open</dt>
        <dd>24 hours, every day</dd>
      </div>
      <div>
        <dt>Call or WhatsApp</dt>
        <dd><a href={contact.phoneLink}>{contact.phone}</a></dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
      </div>
      <div>
        <dt>{contact.handle}</dt>
        <dd>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>{' '}
          and <a href={contact.x} target="_blank" rel="noopener noreferrer">X</a>
        </dd>
      </div>
    </dl>
  )
}

export function Write() {
  return (
    <div className="write">
      <h3>Or send a message</h3>
      <ContactForm />
    </div>
  )
}

export function Reviews() {
  return (
    <div className="reviews">
      {reviews.map((r) => (
        <figure key={r.name}>
          <blockquote>“{r.quote}”</blockquote>
          <figcaption>{r.name}, Google review</figcaption>
        </figure>
      ))}
    </div>
  )
}
