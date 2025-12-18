const express = require('express');
const app = express();

// Middleware pour simuler une erreur
app.get('/', (req, res, next) => {
    // Simule une erreur
    const error = new Error('Quelque chose s\'est mal passé!');
    next(error); // Passe l'erreur au middleware de gestion des erreurs
});

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.stack); // Affiche la pile d'erreurs dans la console
    //res.status(500).send('Erreur interne du serveur!'); // Envoie une réponse d'erreur au client
    // Envoie une réponse JSON avec le statut et le message d'erreur
    res.status(500).json({
        status: 'error',
        message: err.message || 'Erreur interne du serveur'
    });
});

// Démarre le serveur
app.listen(3000, () => {
    console.log('Serveur en écoute sur le port 3000');
});