import express from "express";
import mysql from "mysql";


const app = express();
const port = 5000;
app.get("/Produit/Ajout", (req, res) => {
  res.send("Interface Ajouter!");
});
app.get("/Produit/Suppression", (req, res) => { 
    res.send(" Interface Suppression!");
    });

  const cnx = mysql.createConnection({ 
    host: "localhost",
    user:"root",
    password:"",  
    database:"bd_GestionStock"
  });

cnx.connect((err) => {
    if (err) {
      console.error("Erreur de connexion à la base de données: " + err.stack);
      return;
    }
    console.log("Connecté à la base de données MySQL en tant que id " + cnx.threadId);
  });
app.listen(port, () => {
  console.log("Server est démarrer sur le port :"+port);
});