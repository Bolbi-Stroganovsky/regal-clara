// Els textos del calendari. Per corregir una frase, canvia-la aquí: no cal tocar res més.
// Es pinten com a HTML: <b> funciona, però no hi posis un "<" sol.
// Cada joc té els seus textos al seu fitxer de jocs/ (T.andorra, T.saona...); els reptes d'abans, a app.js o al seu fitxer de jocs/vells/.

var T = {
  ui: {
    back: 'Torna al calendari',
    again: 'Torna-hi a jugar',
    seguent: 'Següent',
    soon: "Aquest episodi encara s'està dibuixant. Torna d'aquí a una estona.",
    so: 'So',
    noSo: 'Sense so',
    badPwd: "Aquesta contrasenya no és bona. Torna-la a escriure o demana-la a l'Adrià.",
    una: 'Has guanyat una pista',
    dues: 'Has guanyat dues pistes',
    que: 'Què és el regal',
    on: 'On és'
  },

  cal: {
    title: 'El calendari de la Clara',
    intro: "Del 13 al 24, cada dia s'obre una història nostra. Les etiquetes s'obren per ordre, quan acabis l'episodi del seu dia.",
    closed: 'Tancat',
    won: 'Fet',
    avui: 'Avui',
    repte: 'Repte amb clau',
    episodi: 'Episodi {n}',
    // Quan toca una porta o una etiqueta tancada. {n} és el dia i {h}, l'hora.
    shut: 'Fins al dia {n}, res. No facis trampes.',
    primer: "Primer, l'episodi del dia {n}. L'etiqueta s'obre quan l'acabis.",
    abans: "Aquesta etiqueta s'obre quan acabis la d'abans.",
    hora: "Aquesta etiqueta s'obre a les {h}.",
    // Al diàleg de l'hora, quan a més falta l'episodi del dia o les etiquetes d'abans.
    primerEpisodi: "I primer has d'acabar l'episodi del dia {n}.",
    primerAbans: "I primer has d'acabar les d'abans.",
    album: 'Àlbum',
    records: '{n} de 12 records',
    ambRegal: "amb la targeta d'embarcament"
  },

  album: {
    title: 'Àlbum',
    intro: 'Cada episodi que guanyes hi deixa un record. Els forats són els dies que et falten.',
    regal: "La targeta d'embarcament i tots els records, per rellegir-los quan vulguis."
  },

  // Quan endevina Londres a Sortides, el 24 a la nit; després, també a l'àlbum.
  regal: {
    title: 'Bon Nadal, Clara',
    intro: "Ens n'anem a Londres l'estiu del 2027, tu i l'Adrià. I sí: a Londres hi ha Sephora."
  }
};

if (typeof module !== 'undefined') module.exports = { T };
