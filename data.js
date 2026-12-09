// Pure game logic, shared by app.js and test.js.

// BEATS[a] lists what a wins against.
var BEATS = {
  Pedra: ['Tisora', 'Llangardaix'],
  Paper: ['Pedra', 'Spock'],
  Tisora: ['Paper', 'Llangardaix'],
  Llangardaix: ['Paper', 'Spock'],
  Spock: ['Pedra', 'Tisora']
};

// Same text whatever the accents, case or spaces she types.
function norm(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '').toUpperCase();
}

// Number under the safe's marker. The face counts up clockwise, so turning it right counts down.
function dialNumber(deg) {
  return ((Math.round(-deg / 3.6) % 100) + 100) % 100;
}

// What she typed for a riddle, minus accents, punctuation, articles and units, so "L'eco." and "eco" match.
var FILLER = ['un', 'una', 'uns', 'unes', 'el', 'la', 'els', 'les', 'l', 'd', 'de', 'es', 'son', 'euro', 'euros', 'cop', 'cops', 'vegades'];
function answerKey(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w && !FILLER.includes(w)).join(' ');
}

// A day of December 2026 opens at midnight on her device (or at the hour given) and stays open afterwards.
// Built from numbers: new Date('2026-12-13') would be midnight UTC, an hour late in Barcelona.
// The 25th no longer has a door; its 20:30 case stays only because test.js still checks it.
function isOpen(day, now, h = 0, m = 0) {
  return now >= (day === 25 ? new Date(2026, 11, 24, 20, 30) : new Date(2026, 11, day, h, m));
}

if (typeof module !== 'undefined') module.exports = { BEATS, norm, dialNumber, answerKey, isOpen };
