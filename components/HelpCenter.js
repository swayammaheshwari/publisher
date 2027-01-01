import QRCode from 'qrcode';
import { asset } from '../lib/asset';
import Icon from './Icon';
import ItemCard from './ItemCard';
import Markdown from './Markdown';

const digits = (value) => String(value).replace(/[^\d+]/g, '');
const whatsappUrl = (number) => `https://wa.me/${String(number).replace(/\D/g, '')}`;

function Contact({ contact }) {
  if (contact.type === 'email') {
    return (
      <li className="contact">
        <Icon name="mail" />
        <a href={`mailto:${contact.value}`}>{contact.value}</a>
      </li>
    );
  }
  const call = `tel:${digits(contact.value)}`;

  return (
    <li className="contact">
      <Icon name="phone" />
      <a href={call}>{contact.value}</a>
      {contact.whatsapp && (
        <a
          className="round whatsapp"
          href={whatsappUrl(contact.whatsapp)}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ${contact.value}`}
        >
          <Icon name="chat" size={14} />
        </a>
      )}
      <a className="round" href={call} aria-label={`Call ${contact.value}`}>
        <Icon name="call" size={14} />
      </a>
    </li>
  );
}

function ContactCard({ card }) {
  return (
    <article className={`help-card ${card.featured ? 'featured' : ''}`}>
      <span className="help-icon">
        <Icon name={card.icon} size={22} />
      </span>
      <h2>{card.title}</h2>
      {card.text && <p>{card.text}</p>}
      <ul>
        {card.points?.map((point) => (
          <li className="point" key={point}>
            <Icon name="check" size={14} />
            {point}
          </li>
        ))}
        {card.contacts?.map((contact) => (
          <Contact key={contact.value} contact={contact} />
        ))}
      </ul>
      {card.button && (
        <a className="help-button" href={asset(card.button.href)} target="_blank" rel="noreferrer">
          {card.button.label} <Icon name="arrow" />
        </a>
      )}
    </article>
  );
}

// "Scan to chat": a QR code that opens a WhatsApp conversation.
async function Chat({ chat, name, avatar }) {
  const url = whatsappUrl(chat.whatsapp);
  const qr = await QRCode.toString(url, { type: 'svg', margin: 0 });

  return (
    <section className="chat">
      <div className="chat-text">
        <span className="pill">WhatsApp</span>
        <h2>{chat.title}</h2>
        <p>{chat.text}</p>
        <a className="help-button" href={url} target="_blank" rel="noreferrer">
          Open WhatsApp <Icon name="arrow" />
        </a>
      </div>
      <div className="phone" aria-hidden="true">
        <div className="phone-head">
          <span className="avatar">{avatar ? <img src={asset(avatar)} alt="" /> : name.charAt(0)}</span>
          <span>
            <strong>{name}</strong>
            {chat.status && <small>{chat.status}</small>}
          </span>
        </div>
        <div className="bubble">Hi! How can we help you today?</div>
        <div className="bubble mine">I have a question.</div>
      </div>
      <div className="scan">
        <strong>Scan to chat</strong>
        <div className="qr" dangerouslySetInnerHTML={{ __html: qr }} />
        <small>Point your phone camera at the code</small>
      </div>
    </section>
  );
}

export default function HelpCenter({ section, site }) {
  const { hero = {}, cards = [], chat, articlesTitle = 'Help articles' } = section.config;

  return (
    <main className="help">
      <div className="help-inner">
        <header className="help-hero">
          {hero.badge && <span className="pill">{hero.badge}</span>}
          <h1>{hero.title ?? section.title}</h1>
          <p>{hero.text ?? section.description}</p>
        </header>

        {cards.length > 0 && (
          <div className="help-cards">
            {cards.map((card) => (
              <ContactCard key={card.title} card={card} />
            ))}
          </div>
        )}

        {chat?.whatsapp && <Chat chat={chat} name={site.name} avatar={site.favicon} />}

        {section.index && <Markdown base={section.url}>{section.index.body}</Markdown>}

        {section.tree.length > 0 && (
          <section className="help-articles">
            <h2>{articlesTitle}</h2>
            <div className="grid">
              {section.tree.map((item) => (
                <ItemCard key={item.url} item={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
