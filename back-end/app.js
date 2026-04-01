const express = require("express");
const app = express();
const port = 3000;
// Définition d'une route simple
app.get("/", (req, res) => {
  res.send("Bienvenue sur mon API Express !");
});
// Démarrage du serveur
app.listen(port, () => {
  console.log(`Serveur Express écoutant sur le port ${port}`);
});
