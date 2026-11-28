// Date degli eventi: accettano "2026-12-12", "2022-07" o "2015".
const MESI = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
const MESI_LUNGHI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

// Scarto di Roma rispetto a UTC in quel momento ("+01:00" o "+02:00").
function scartoRoma(anno: number, mese: number, giorno: number, ora = 12) {
  const utc = new Date(Date.UTC(anno, mese - 1, giorno, ora));
  const roma = new Date(utc.toLocaleString('en-US', { timeZone: 'Europe/Rome' }));
  const base = new Date(utc.toLocaleString('en-US', { timeZone: 'UTC' }));
  const h = Math.round((roma.getTime() - base.getTime()) / 3600000);
  return `${h < 0 ? '-' : '+'}${String(Math.abs(h)).padStart(2, '0')}:00`;
}

export function leggiData(data: string, ora?: string) {
  const [a, m, g] = String(data).split('-').map(Number);
  const precisione = g ? 'giorno' : m ? 'mese' : 'anno';
  const due = (n: number) => String(n).padStart(2, '0');
  let iso = String(a);
  if (m) iso += `-${due(m)}`;
  if (g) iso += `-${due(g)}`;
  if (g && ora) iso += `T${ora.padStart(5, '0')}${scartoRoma(a, m, g, Number(ora.split(':')[0]))}`;
  // Ultimo istante utile: un evento resta "prossimo" fino alla fine del giorno (o del mese, o dell'anno).
  const fine = new Date(Date.UTC(a, m ? (g ? m - 1 : m) : 12, g ? g + 1 : 1));
  return {
    anno: a,
    mese: m || null,
    giorno: g || null,
    precisione,
    iso,
    fine,
    giornoDueCifre: g ? due(g) : null,
    meseAnno: m ? `${MESI[m - 1]} ${a}` : String(a),
    estesa: g ? `${g} ${MESI_LUNGHI[m - 1]} ${a}` : m ? `${MESI_LUNGHI[m - 1]} ${a}` : String(a),
  };
}

type ConData = { data: { data: string; ora?: string } };

// Divide gli eventi in prossimi (dal più vicino) e passati (dal più recente), alla data della build.
export function dividiEventi<T extends ConData>(eventi: T[], adesso = new Date()) {
  const con = eventi.map((e) => ({ e, d: leggiData(e.data.data, e.data.ora) }));
  const chiave = (x: { d: ReturnType<typeof leggiData> }) => x.d.iso;
  const prossimi = con.filter((x) => x.d.fine > adesso).sort((x, y) => chiave(x).localeCompare(chiave(y))).map((x) => x.e);
  const passati = con.filter((x) => x.d.fine <= adesso).sort((x, y) => chiave(y).localeCompare(chiave(x))).map((x) => x.e);
  return { prossimi, passati };
}
