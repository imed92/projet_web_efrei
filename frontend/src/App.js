// src/App.js
// Composant principal de l'application

import React, { useState, useEffect } from 'react';
import { getUsers, createUser } from './services/api';
import './App.css';

function App() {
  // STATE : Les données qui peuvent changer
  const [users, setUsers] = useState([]); // Liste des utilisateurs
  const [nom, setNom] = useState(''); // Valeur du champ nom
  const [email, setEmail] = useState(''); // Valeur du champ email
  const [loading, setLoading] = useState(false); // État de chargement
  const [error, setError] = useState(null); // Messages d'erreur

  // useEffect : S'exécute au chargement du composant
  // Ici, on charge les utilisateurs au démarrage
  useEffect(() => {
    chargerUtilisateurs();
  }, []); // [] = s'exécute une seule fois au démarrage

  // Fonction pour charger les utilisateurs depuis le backend
  const chargerUtilisateurs = async () => {
    try {
      setLoading(true);
      setError(null);
      // ici data = données liste des users
      const data = await getUsers();
      setUsers(data); // Met à jour la liste
    } catch (err) {
      setError('Impossible de charger les utilisateurs. Le serveur PHP est-il démarré ?');
    } finally {
      setLoading(false);
    }
  };

  // Fonction appelée quand on soumet le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Validation simple
    if (!nom || !email) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Crée l'objet à envoyer au backend
      const newUser = {
        nom: nom,
        email: email
      };

      // Envoie au backend
      await createUser(newUser);

      // Réinitialise le formulaire
      setNom('');
      setEmail('');

      // Recharge la liste des utilisateurs
      await chargerUtilisateurs();

      alert('Utilisateur créé avec succès !');
    } catch (err) {
      setError('Erreur lors de la création de l\'utilisateur');
    } finally {
      setLoading(false);
    }
  };

  // RENDER : Ce qui s'affiche à l'écran
  return (
    <div className="App">
      <header className="App-header">
        <h1>Gestion des Utilisateurs</h1>
      </header>

      <div className="container">
        {/* FORMULAIRE DE CRÉATION */}
        <div className="form-section">
          <h2>Créer un nouvel utilisateur</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nom">Nom :</label>
              <input
                type="text"
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="John Doe"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email :</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                disabled={loading}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Création...' : 'Créer l\'utilisateur'}
            </button>
          </form>
        </div>

        {/* AFFICHAGE DES ERREURS */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* LISTE DES UTILISATEURS */}
        <div className="users-section">
          <h2>Liste des utilisateurs</h2>
          <button onClick={chargerUtilisateurs} disabled={loading}>
            🔄 Actualiser
          </button>

          {loading && <p>Chargement...</p>}

          {!loading && users.length === 0 && (
            <p>Aucun utilisateur trouvé.</p>
          )}

          {!loading && users.length > 0 && (
            <div className="users-grid">
              {users.map((user) => (
                <div key={user.id || user.email} className="user-card">
                  <h3>{user.nom}</h3>
                  <p>{user.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
