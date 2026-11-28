// Collezioni dei contenuti. I dati vivono in src/data/ (YAML); gli schemi in src/schemi/.
// Un dato mancante o scritto male ferma la build con un messaggio che indica file e campo.
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { contatti } from './schemi/contatti';
import { corso } from './schemi/corsi';
import { evento } from './schemi/eventi';
import { percorso } from './schemi/percorsi';
import { scuola } from './schemi/scuola';
import { certificazioni } from './schemi/certificazioni';

const singolo = (nome: string) => glob({ pattern: `${nome}.yaml`, base: './src/data' });

export const collections = {
  contatti: defineCollection({ loader: singolo('contatti'), schema: contatti }),
  scuola: defineCollection({ loader: singolo('scuola'), schema: scuola }),
  certificazioni: defineCollection({ loader: singolo('certificazioni'), schema: certificazioni }),
  corsi: defineCollection({ loader: glob({ pattern: '*.yaml', base: './src/data/corsi' }), schema: corso }),
  percorsi: defineCollection({ loader: file('./src/data/percorsi.yaml'), schema: percorso }),
  eventi: defineCollection({ loader: file('./src/data/eventi.yaml'), schema: evento }),
  redirect: defineCollection({
    loader: file('./src/data/redirect.yaml'),
    schema: z.object({ id: z.string(), a: z.string(), nota: z.string().optional() }),
  }),
};
