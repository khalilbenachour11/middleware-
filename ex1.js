const express = require("express");
const app = express();
var count=0;
// Middleware de journalisation
const loggerMiddleware = (req, res, next) => {
    count++;
  const now = new Date();
  const date = now.toLocaleDateString();
  const time = now.toLocaleTimeString();
  console.log(`[${date} ${time}] ${req.method} ${req.path} Nbre de visiste: ${count} `);

 next()
};
// Utiliser le middleware dans l'application
app.use('/exercice1',loggerMiddleware);

// Exemple de route pour tester le middleware
app.get("/", (req, res) => {
  res.send("Exercice 1!");
});

app.get("/exercice1", (req, res) => {
  res.send("Une deuxieme API");
});
app.listen(3000, () => {
  console.log("Serveur démarré sur le port 3000");
});
