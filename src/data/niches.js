// Cada clave es el valor de ?demo= en el enlace. La usan la página y middleware.js
import barber from './barber-config.json';
import spa from './spa-config.json';
import dental from './dental-config.json';
import salon from './salon-config.json';
import tattoo from './tattoo-config.json';
import vet from './vet-config.json';
import psychology from './psychology-config.json';
import workshop from './workshop-config.json';
import gym from './gym-config.json';
import optics from './optics-config.json';
import lab from './lab-config.json';
import driving from './driving-config.json';
import academy from './academy-config.json';
import courts from './courts-config.json';

export const niches = {
  barberia: barber,
  spa,
  dentista: dental,
  salon,
  tatuajes: tattoo,
  veterinaria: vet,
  psicologia: psychology,
  taller: workshop,
  gimnasio: gym,
  optica: optics,
  laboratorio: lab,
  autoescuela: driving,
  idiomas: academy,
  canchas: courts,
};

export const defaultNiche = 'barberia';
