const express = require('express');
const app = express();
app.use(express.json());
const validateProductData = (req, res, next) => {
    const { name, price } = req.body;
    // Vérification du champ "name"
    if (!name || typeof name !== 'string' || name.trim() === '') {
        const error = new Error("Le champ 'name' est requis et doit être une chaîne non vide.");
        error.status = 400;
        return next(error);
    }
    if (price === undefined || typeof price !== 'number' || price <= 0) {
        const error = new Error("Le champ 'price' est requis et doit être un nombre positif.");
        error.status = 400;
        return next(error);
    }
    next(); 
};

// Middleware de gestion des erreurs
const errorHandler = (err, req, res, next) => {
    console.error(err.stack); // Log de l'erreur pour le débogage
    res.status(err.status || 500).json({
        message: err.message || 'Une erreur est survenue sur le serveur.',
    });
};
app.post('/add-product', validateProductData, (req, res) => {
    const { name, price } = req.body;
    res.json({
        message: 'Produit ajouté avec succès!',
        product: {
            name,
            price
        }
    });
});

// Utiliser le middleware de gestion des erreurs
app.use(errorHandler);

// Démarrer le serveur
app.listen(3000, () => {
    console.log('Serveur démarré sur le port 3000');
});
