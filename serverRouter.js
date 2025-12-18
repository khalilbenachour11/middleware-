const express = require("express");
const app = express();
const router = express.Router();

// Une fonction middleware sans chemin qui s'exécute pour chaque requête vers le routeur
router.use(function (req, res, next) {
  console.log("Hello World!");
  next();
});

//Lorsque vous accédez à /demo/foo, le serveur répond avec "Foo".
router.get("/foo", (req, res) => {
  res.send("Foo");
});

//Lorsque vous accédez à /demo/bar, le serveur répond avec "Bar".
router.get("/bar", (req, res) => {
  res.send("Bar");
});

// On monte le routeur sur l'app , Cela signifie que toutes les routes
//définies dans ce routeur seront accessibles sous le préfixe /demo.
app.use("/demo", router);

const hostname = "127.0.0.1";
const port = process.env.PORT || 3000;

app.listen(port, hostname, () => {
  console.log(`Serveur démarré sur http://${hostname}:${port}`);
});
