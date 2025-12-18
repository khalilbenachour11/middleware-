const express = require('express');
const app = express();

// Middleware intégré pour analyser les corps de requêtes JSON
app.use(express.json());

// Route pour traiter une requête POST
app.post('/data', (req, res) => {
    // Accède aux données envoyées dans le corps de la requête
    const receivedData = req.body;
    
    // Répond à la requête avec les données reçues
    res.status(200).json({
        message: 'Données reçues avec succès!',
        data: receivedData
    });
});

// Gestionnaire d'erreurs simple
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Erreur interne du serveur' });
});

// Démarre le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur en écoute sur le port ${PORT}`);
});