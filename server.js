const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const xml2js = require('xml2js');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./consultas.db', (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err);
    } else {
        console.log('Conectado a la base de datos SQLite');
        inicializarBaseDatos();
    }
});

function inicializarBaseDatos() {
    const createTableSQL = `
        CREATE TABLE IF NOT EXISTS consultas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            fecha_consulta DATETIME NOT NULL,
            fecha_tipo_cambio DATE NOT NULL,
            tipo_cambio DECIMAL(10, 4) NOT NULL,
            origen_api VARCHAR(100) NOT NULL
        )
    `;
    
    db.run(createTableSQL, (err) => {
        if (err) {
            console.error('Error al crear la tabla:', err);
        } else {
            console.log('Tabla de consultas lista');
        }
    });
}

async function consumirAPIBanguat() {
    const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
               xmlns:xsd="http://www.w3.org/2001/XMLSchema" 
               xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <TipoCambioDia xmlns="http://www.banguat.gob.gt/variables/ws/" />
  </soap:Body>
</soap:Envelope>`;

    try {
        const response = await fetch('https://www.banguat.gob.gt/variables/ws/TipoCambio.asmx', {
            method: 'POST',
            headers: {
                'Content-Type': 'text/xml; charset=utf-8',
                'SOAPAction': 'http://www.banguat.gob.gt/variables/ws/TipoCambioDia'
            },
            body: soapEnvelope
        });

        const xmlText = await response.text();
        const parser = new xml2js.Parser({ explicitArray: false });
        const result = await parser.parseStringPromise(xmlText);
        
        const tipoCambioData = result['soap:Envelope']['soap:Body']['TipoCambioDiaResponse']['TipoCambioDiaResult']['CambioDolar']['VarDolar'];
        
        const fechaOriginal = tipoCambioData['fecha'];
        const partes = fechaOriginal.split('/');
        const fechaISO = `${partes[2]}-${partes[1]}-${partes[0]}`;
        
        return {
            fecha: fechaISO,
            tipoCambio: parseFloat(tipoCambioData['referencia'])
        };
        
    } catch (error) {
        console.error('Error al consumir API:', error);
        throw new Error('No se pudo obtener el tipo de cambio del Banco de Guatemala');
    }
}

function guardarConsulta(fechaTipoCambio, tipoCambio) {
    return new Promise((resolve, reject) => {
        const fechaConsulta = new Date().toISOString();
        const sql = `INSERT INTO consultas (fecha_consulta, fecha_tipo_cambio, tipo_cambio, origen_api) 
                     VALUES (?, ?, ?, ?)`;
        
        db.run(sql, [fechaConsulta, fechaTipoCambio, tipoCambio, 'TipoCambioDia'], function(err) {
            if (err) {
                reject(err);
            } else {
                resolve(this.lastID);
            }
        });
    });
}

app.get('/api/tipo-cambio', async (req, res) => {
    try {
        const data = await consumirAPIBanguat();
        await guardarConsulta(data.fecha, data.tipoCambio);
        
        res.json({
            fechaConsulta: new Date().toISOString(),
            fechaTipoCambio: data.fecha,
            tipoCambio: data.tipoCambio.toFixed(4)
        });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/historial', (req, res) => {
    const sql = `SELECT * FROM consultas ORDER BY fecha_consulta DESC LIMIT 20`;
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
