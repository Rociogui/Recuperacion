CREATE TABLE IF NOT EXISTS consultas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha_consulta DATETIME NOT NULL,
    fecha_tipo_cambio DATE NOT NULL,
    tipo_cambio DECIMAL(10, 4) NOT NULL,
    origen_api VARCHAR(100) NOT NULL
);

INSERT INTO consultas (id, fecha_consulta, fecha_tipo_cambio, tipo_cambio, origen_api) VALUES
(1, '2025-11-19T14:42:32.913Z', '2025-11-19', 7.6545, 'TipoCambioDia'),
(2, '2025-11-19T15:00:43.584Z', '2025-11-19', 7.6545, 'TipoCambioDia'),
(3, '2025-11-19T15:08:25.139Z', '2025-11-19', 7.6545, 'TipoCambioDia'),
(4, '2025-11-19T18:35:32.802Z', '2025-11-19', 7.6545, 'TipoCambioDia'),
(5, '2025-11-19T18:36:57.135Z', '2025-11-19', 7.6545, 'TipoCambioDia');
