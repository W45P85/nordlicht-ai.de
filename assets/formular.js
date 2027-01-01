const formular = document.getElementById('formular');
const meldung = document.getElementById('meldung');
const knopf = formular.querySelector('button');
const TEXTE = {
  ok: 'Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns bei Ihnen.',
  eingabe: 'Bitte prüfen Sie Name, E-Mail-Adresse und Nachricht.',
  versand: 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal oder schreiben Sie uns direkt per E-Mail.',
};

function zeigen(art) {
  meldung.textContent = TEXTE[art] || TEXTE.versand;
  meldung.dataset.art = art === 'ok' ? 'ok' : 'fehler';
  meldung.hidden = false;
  formular.hidden = art === 'ok';
  formular.style.display = art === 'ok' ? 'none' : '';
  meldung.focus();
}

formular.addEventListener('submit', async (e) => {
  e.preventDefault();
  knopf.disabled = true;
  knopf.textContent = 'Wird gesendet …';
  let art = 'versand';
  const daten = new URLSearchParams(new FormData(formular));
  daten.set('js', '1');
  try {
    const antwort = await fetch(formular.getAttribute('action'), {
      method: 'POST',
      body: daten, // als einfaches Formular, damit Google Apps Script es lesen kann
    });
    art = (await antwort.json()).status;
  } catch { /* art bleibt "versand" */ }
  knopf.disabled = false;
  knopf.textContent = 'Nachricht senden';
  zeigen(art);
});
