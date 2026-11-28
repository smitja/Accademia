// Dati strutturati schema.org: MusicSchool (ogni pagina), Course (schede), Event (appuntamenti).
import { contatti } from './dati';
import { leggiData } from './eventi';

const GIORNI = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export async function scuolaJsonLd(sito: URL) {
  const c = await contatti();
  const giorni = (da: number, a: number) => GIORNI.slice(da, a + 1);
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicSchool',
    '@id': new URL('/#scuola', sito).href,
    name: c.nome,
    url: new URL('/', sito).href,
    telephone: c.telefono.link,
    email: c.email,
    foundingDate: '1992',
    vatID: c.partita_iva,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.sede.via,
      postalCode: c.sede.cap,
      addressLocality: c.sede.citta,
      addressRegion: c.sede.provincia,
      addressCountry: 'IT',
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.sede.lat, longitude: c.sede.lng },
    openingHoursSpecification: c.orari.map((f) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: giorni(f.da, f.a),
      opens: f.apre.padStart(5, '0'),
      closes: f.chiude.padStart(5, '0'),
    })),
    sameAs: Object.values(c.social),
  };
}

export function corsoJsonLd(sito: URL, corso: { nome: string; href: string; descrizione: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `Corso di ${corso.nome.toLowerCase()}`,
    description: corso.descrizione,
    url: new URL(corso.href, sito).href,
    inLanguage: 'it',
    provider: { '@id': new URL('/#scuola', sito).href },
  };
}

type Evento = { titolo: string; data: string; ora?: string; luogo?: string; citta?: string; descrizione?: string; link?: string };

export function eventoJsonLd(sito: URL, e: Evento) {
  const d = leggiData(e.data, e.ora);
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: e.titolo,
    startDate: d.iso,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    ...(e.descrizione ? { description: e.descrizione } : {}),
    location: {
      '@type': 'Place',
      name: e.luogo ?? e.citta ?? 'Latina',
      address: { '@type': 'PostalAddress', addressLocality: e.citta ?? 'Latina', addressCountry: 'IT' },
    },
    organizer: { '@id': new URL('/#scuola', sito).href },
    ...(e.link ? { url: e.link } : { url: new URL('/eventi', sito).href }),
  };
}
