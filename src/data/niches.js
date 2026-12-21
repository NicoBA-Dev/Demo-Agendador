// Cada clave es el valor de ?demo= en el enlace. La usan la página y middleware.js
import barber from './barber-config.json';
import spa from './spa-config.json';
import dental from './dental-config.json';
import salon from './salon-config.json';
import tattoo from './tattoo-config.json';
import vet from './vet-config.json';
import psychology from './psychology-config.json';
import workshop from './workshop-config.json';

export const niches = {
  barberia: barber,
  spa,
  dentista: dental,
  salon,
  tatuajes: tattoo,
  veterinaria: vet,
  psicologia: psychology,
  taller: workshop,
};

export const defaultNiche = 'barberia';
