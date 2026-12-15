const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Ruta 1: pagina principal.
app.get('/', (req, res) => {
    res.send('<h1>Mi primera aplicacion Express</h1>' +
             '<p>Desplegada con Docker y AWS</p>');
});

// Ruta 2: saludo personalizado.
app.get('/saludo/:nombre', (req, res) => {
    const nombre = req.params.nombre;
    res.type('text/plain').send('Hola, ' + nombre);
});

// Ruta 3: devuelve informacion JSON.
app.get('/api/estado', (req, res) => {
    res.json({
        aplicacion: 'T05-PR01',
        estado: 'funcionando',
        fecha: new Date().toISOString()
    });
});
// Ruta 4: version de la aplicacion.
app.get('/version', (req, res) => {
    res.json({
        version: '2.0',
        mensaje: 'Aplicacion actualizada desde GitHub'
    });
});

// Iniciar servidor.
app.listen(port, '0.0.0.0', () => {
    console.log('Express escuchando en el puerto ' + port);
});
