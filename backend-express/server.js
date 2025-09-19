const express = require('express');
const app = express();
const port = 3000;

// Middleware para que Express use JSON
app.use(express.json());

// Endpoint de prueba
app.get('/', (req, res) => {
    res.send('Hola Mundo');
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});