const http = require('http');

const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Bennani', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Idrissi', prenom: 'Salma', filiere: 'RESEAUX' },
    { id: 4, nom: 'Tazi', prenom: 'Omar', filiere: 'DESIGN' },
    { id: 5, nom: 'Chraibi', prenom: 'Lina', filiere: 'DEV' }
];

// Envoie une réponse texte
const sendText = (res, status, text) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(text);
};

// Envoie une réponse JSON
const sendJson = (res, status, data) => {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
};

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);

    if (req.method === 'GET' && req.url === '/') {
        sendText(res, 200, 'Bienvenue dans Student API');
    } else if (req.method === 'GET' && req.url === '/students') {
        sendJson(res, 200, students);
    } else if (req.method === 'GET' && req.url === '/about') {
        sendText(res, 200, 'Student API - gestion des étudiants, version 1.0.0');
    } else if (req.method === 'GET' && req.url === '/health') {
        sendJson(res, 200, { status: 'OK', service: 'Student API' });
    } else {
        sendText(res, 404, 'Route introuvable');
    }
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
    console.log(`Student API : ${PORT}`);
});
