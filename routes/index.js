var express = require('express');
var router = express.Router();

// Funciones de lectura del profesor (subimos un nivel desde routes/)
const { obtenerCabecera, obtenerTarjetas } = require('../data/data');

// Prepara los datos para las vistas: así las dos rutas reciben exactamente lo mismo
function datosVista() {
  return {
    cabecera: obtenerCabecera(),
    tarjetas: obtenerTarjetas()
  };
}

/* GET / → redirige a la versión Bootstrap para no tener una página vacía */
router.get('/', function (req, res) {
  res.redirect('/bootstrap');
});

/* GET /bootstrap → renderiza bootstrap.ejs con los datos */
router.get('/bootstrap', function (req, res) {
  res.render('bootstrap', datosVista());
});

/* GET /tailwind → renderiza tailwind.ejs con los mismos datos */
router.get('/tailwind', function (req, res) {
  res.render('tailwind', datosVista());
});

module.exports = router;