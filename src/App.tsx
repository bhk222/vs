
import { useState } from 'react';
import './App.css';

function getStats(birthDate: Date) {
  const now = new Date();
  const ageMs = now.getTime() - birthDate.getTime();
  const ageYears = ageMs / (1000 * 60 * 60 * 24 * 365.25);
  const ageDays = ageMs / (1000 * 60 * 60 * 24);
  const ageHours = ageMs / (1000 * 60 * 60);
  // const ageMinutes = ageMs / (1000 * 60); // supprimé car inutilisé
  const ageSeconds = Math.floor(ageMs / 1000);

  const heartBeats = Math.round(ageDays * 24 * 60 * 70); // 70 bpm
  const breaths = Math.round(ageDays * 24 * 60 * 16); // 16 bpm
  const earthRotations = Math.floor(ageDays); // 1 rotation par jour
  const airLiters = Math.round(breaths * 0.5); // 0.5L par respiration
  const dreams = Math.round(ageDays * 1.7); // 1.7 rêves par nuit
  const meals = Math.round(ageDays * 3); // 3 repas par jour
  const blinks = Math.round(ageHours * 900); // 900 clignements/heure
  const wordsSpoken = Math.round(ageDays * 16000); // 16 000 mots/jour (moyenne)
  const kmAroundSun = Math.round(ageDays * 2_573_000); // 2 573 000 km/jour

  return {
    ageYears: Math.floor(ageYears),
    ageDays: Math.floor(ageDays),
    heartBeats,
    breaths,
    earthRotations,
    airLiters,
    dreams,
    meals,
    blinks,
    wordsSpoken,
    kmAroundSun,
    ageSeconds,
  };
}


function App() {
  const [birth, setBirth] = useState('');
  const [stats, setStats] = useState<null | ReturnType<typeof getStats>>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalc = () => {
    setError(null);
    setStats(null);
    if (!birth) {
      setError('Veuillez entrer une date de naissance.');
      return;
    }
    const date = new Date(birth);
    if (isNaN(date.getTime())) {
      setError('Date invalide.');
      return;
    }
    if (date > new Date()) {
      setError('La date ne peut pas être dans le futur.');
      return;
    }
    setStats(getStats(date));
  };

  return (
    <div className="container">
      <div className="ui-header">
        <span className="ui-emoji" role="img" aria-label="birthday">🎂</span>
        <h1>Calculateur d'âge PWA</h1>
        <p className="ui-desc">Découvre des statistiques étonnantes sur ta vie !</p>
      </div>
      <form className="ui-form" onSubmit={e => { e.preventDefault(); handleCalc(); }}>
        <input
          type="date"
          value={birth}
          onChange={e => setBirth(e.target.value)}
          className="ui-date"
        />
        <button type="submit" className="ui-btn">Calculer</button>
        <button type="button" className="ui-btn ui-btn-reset" onClick={() => { setBirth(''); setStats(null); setError(null); }}>Réinitialiser</button>
      </form>
      {error && (
        <div className="ui-error">{error}</div>
      )}
      {!stats && !error && (
        <div className="ui-welcome">
          <span role="img" aria-label="fête" style={{fontSize: 48}}>🎉</span>
          <div>Prêt à découvrir des infos étonnantes sur votre vie&nbsp;?</div>
        </div>
      )}
      {stats && (
        <div className="ui-result-card">
          <div className="ui-summary">
            <span role="img" aria-label="party">🥳</span>
            <div>Tu as <b>{stats.ageYears} ans</b> et tu as vécu <b>{stats.ageDays} jours</b> !</div>
          </div>
          <ul className="ui-stats-list">
            <li><span>⏱️</span> <b>{stats.ageSeconds.toLocaleString('fr-FR')}</b> secondes vécues</li>
            <li><span>❤️</span> <b>{stats.heartBeats.toLocaleString('fr-FR')}</b> battements de cœur</li>
            <li><span>🌬️</span> <b>{stats.breaths.toLocaleString('fr-FR')}</b> respirations</li>
            <li><span>🌍</span> <b>{stats.earthRotations.toLocaleString('fr-FR')}</b> tours de Terre</li>
            <li><span>💨</span> <b>{stats.airLiters.toLocaleString('fr-FR')}</b> litres d'air respirés</li>
            <li><span>💤</span> <b>{stats.dreams.toLocaleString('fr-FR')}</b> rêves faits</li>
            <li><span>🍽️</span> <b>{stats.meals.toLocaleString('fr-FR')}</b> repas pris</li>
            <li><span>👁️</span> <b>{stats.blinks.toLocaleString('fr-FR')}</b> clignements d'yeux</li>
            <li><span>🗣️</span> <b>{stats.wordsSpoken.toLocaleString('fr-FR')}</b> mots prononcés</li>
            <li><span>☀️</span> <b>{stats.kmAroundSun.toLocaleString('fr-FR')}</b> km autour du Soleil</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
