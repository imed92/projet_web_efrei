// src/services/api.js
// Ce fichier gère toute la communication avec le backend PHP

const API_BASE_URL = 'http://localhost:2001';

// Fonction pour récupérer tous les utilisateurs
export const getUsers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/json`);
    // console.log(`${API_BASE_URL}/users/json`);
    // console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Erreur de réponse:', errorText);
      throw new Error(`Erreur ${response.status}: ${errorText || 'Erreur lors de la récupération des utilisateurs'}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur dans getUsers:', error);
    throw error;
  }
};

// Fonction pour créer un nouvel utilisateur
export const createUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error('Erreur lors de la création de l\'utilisateur');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur:', error);
    throw error;
  }
};

// Vous pouvez ajouter d'autres fonctions ici :
// - deleteUser(id)
// - updateUser(id, userData)
// - getUserById(id)
