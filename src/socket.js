const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public')); // Sert les fichiers statiques (HTML, JS...)

io.on('connection', (socket) => {
  console.log('Un utilisateur est connecté');

  socket.on('chat message', (msg) => {
    io.emit('chat message', msg); // Envoie le message à tout le monde
  });

  socket.on('disconnect', () => {
    console.log('Un utilisateur est déconnecté');
  });
});

http.listen(3000, () => {
  console.log('Serveur lancé sur http://localhost:3000');
});