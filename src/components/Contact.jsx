import { person, sectionColors } from '../content.js';
import Icon from './Icon.jsx';
import styles from './Contact.module.css';
import stickers from './Sticker.module.css';

const handle = (url) => url.replace(/\/$/, '').split('/').pop();

// One sticker card for each way to reach me, in the same order as the links by the photo.
const CARDS = [
  { href: person.resumePage, label: 'Resume', value: 'View the PDF', icon: 'doc', color: '', tilt: '-3deg' },
  { href: `mailto:${person.email}`, label: 'Email', value: person.email, icon: 'mail', color: 'seafoam', tilt: '2deg' },
  { href: person.github, label: 'GitHub', value: handle(person.github), icon: 'code', color: 'teal', tilt: '-2deg', external: true },
  { href: person.linkedin, label: 'LinkedIn', value: handle(person.linkedin), icon: 'linkedin', color: 'sand', tilt: '3deg', external: true },
];

export default function Contact() {
  return (
    <footer id="contact" className={styles.contact} data-bg={sectionColors.contact}>
      <div className={`${styles.body} lift`}>
        <h2 className={`${styles.title} display`} data-deal data-splash data-lift="title">Say hello</h2>
        <div className={styles.cards}>
          {CARDS.map(({ href, label, value, icon, color, tilt, external }) => (
            <a
              key={label}
              href={href}
              className={`${stickers.sticker} ${stickers.card} ${color ? stickers[color] : ''} ${styles.card}`}
              style={{ '--t': tilt }}
              data-deal
              data-splash
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={icon} size={30} />
              <span className={`${styles.label} display`}>{label}</span>{' '}
              <span className={styles.value}>{value}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
