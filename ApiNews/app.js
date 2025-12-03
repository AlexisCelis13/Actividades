console.log('Paso 1: Iniciando aplicación...');

try {
    const express = require('express');
    console.log('Paso 2: Express cargado correctamente');

    const app = express();
    const PORT = 3000;

    console.log('Paso 3: Configurando rutas...');
    
    app.get('/', (req, res) => {
        res.json({ message: 'API News funcionando correctamente' });
    });

    console.log('Paso 4: Iniciando servidor...');
    
    app.listen(PORT, () => {
        console.log(`✅ Servidor funcionando en http://localhost:${PORT}`);
    });

} catch (error) {
    console.error('❌ Error:', error.message);
}