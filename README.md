# Sistema de Consulta de Tipo de Cambio - Banco de Guatemala

## Descripcion

Aplicacion web que consume el API SOAP del Banco de Guatemala para consultar el tipo de cambio del dolar estadounidense (USD) a quetzal guatemalteco (GTQ). El sistema almacena cada consulta en una base de datos SQLite y proporciona una interfaz intuitiva con calculadora de conversion en tiempo real.

## Tecnologias Utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

### Backend
- Node.js
- Express.js
- SQLite3
- xml2js (para parsear XML/SOAP)
- CORS

### Base de Datos
- SQLite

## Consumo del API

El sistema consume el metodo TipoCambioDia del API SOAP del Banco de Guatemala disponible en:
https://www.banguat.gob.gt/variables/ws/TipoCambio.asmx

### Proceso de Consumo

1. Se construye un sobre SOAP (envelope) con la peticion XML
2. Se envia mediante POST con los headers apropiados
3. Se recibe la respuesta en formato XML
4. Se parsea el XML usando xml2js para extraer los datos
5. Se obtiene la fecha y el tipo de cambio de referencia
6. Se convierte la fecha del formato dd/MM/yyyy a formato ISO para la base de datos

### Datos Obtenidos

- Fecha del tipo de cambio
- Monto del tipo de cambio (USD a GTQ)

## Instrucciones de Instalacion

### Requisitos Previos

- Node.js (version 14 o superior)
- npm (viene incluido con Node.js)

### Pasos de Instalacion

1. Clonar el repositorio:
```
git clone https://github.com/Rociogui/Recuperacion.git
cd Recuperacion
```

2. Instalar las dependencias:
```
npm install
```

3. Iniciar el servidor:
```
npm start
```

4. Abrir el navegador y acceder a:
```
http://localhost:3000
```

## Estructura del Proyecto

```
Recuperacion22nov/
|-- public/
|   |-- index.html
|   |-- styles.css
|   |-- script.js
|-- server.js
|-- package.json
|-- .gitignore
|-- consultas.db
|-- README.md
```

### Descripcion de Archivos

- **server.js**: Servidor backend que maneja las peticiones, consume el API SOAP y gestiona la base de datos
- **public/index.html**: Estructura HTML de la interfaz de usuario
- **public/styles.css**: Estilos CSS de la aplicacion
- **public/script.js**: Logica del frontend y manejo de eventos
- **consultas.db**: Base de datos SQLite que almacena las consultas
- **package.json**: Configuracion del proyecto y dependencias

## Capturas de Pantalla

### Aplicacion en funcionamiento
![Aplicacion completa](capturas/01_aplicacion_completa.png)

### Consulta exitosa
![Consulta exitosa](capturas/02_consulta_exitosa.png)

### Calculadora de conversion
![Calculadora](capturas/03_calculadora_conversion.png)

### Historial de consultas
![Historial](capturas/04_historial_consultas.png)

### Base de datos
![Base de datos](capturas/05_base_datos.png)

### Codigo del servidor
![Codigo servidor](capturas/06_codigo_servidor.png)

### Estructura del proyecto
![Estructura](capturas/07_estructura_proyecto.png)

### Servidor en ejecucion
![Servidor corriendo](capturas/08_servidor_corriendo.png)

## Esquema de Base de Datos

### Tabla: consultas

| Campo | Tipo | Descripcion |
|-------|------|-------------|
| id | INTEGER | Identificador unico (autoincremental) |
| fecha_consulta | DATETIME | Fecha y hora en que se realizo la consulta al API |
| fecha_tipo_cambio | DATE | Fecha del tipo de cambio retornada por el API |
| tipo_cambio | DECIMAL(10,4) | Monto del tipo de cambio (USD a GTQ) |
| origen_api | VARCHAR(100) | Metodo del API utilizado (TipoCambioDia) |

### Ejemplo de Consulta SQL

```sql
CREATE TABLE IF NOT EXISTS consultas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha_consulta DATETIME NOT NULL,
    fecha_tipo_cambio DATE NOT NULL,
    tipo_cambio DECIMAL(10, 4) NOT NULL,
    origen_api VARCHAR(100) NOT NULL
);
```

## Funcionalidades

### Consulta de Tipo de Cambio

- Boton para consultar el tipo de cambio actual del Banco de Guatemala
- Muestra la fecha de consulta y la fecha del tipo de cambio
- Muestra el valor del tipo de cambio con formato Q 0.00
- Guarda automaticamente cada consulta en la base de datos

### Calculadora de Conversion

- Conversion en tiempo real de USD a GTQ
- Conversion en tiempo real de GTQ a USD
- Se actualiza automaticamente con el ultimo tipo de cambio consultado
- Interfaz intuitiva con campos numericos

### Historial de Consultas

- Muestra las ultimas 20 consultas realizadas
- Informacion detallada de cada consulta (ID, fecha, metodo API, monto)
- Reloj en tiempo real mostrando fecha y hora actual
- Actualizacion automatica al realizar nuevas consultas

### Reloj en Tiempo Real

- Fecha completa en formato largo (dia de la semana, dia, mes, año)
- Hora actualizada segundo a segundo
- Ubicado en la seccion del historial

## Arquitectura

### Patron de Diseño

Cliente-Servidor con separacion de responsabilidades:

- **Frontend**: Interfaz de usuario responsiva con HTML, CSS y JavaScript
- **Backend**: API REST con Express que consume el API SOAP del Banguat
- **Base de Datos**: SQLite para persistencia de datos

### Flujo de Datos

1. Usuario hace clic en "Consultar Tipo de Cambio"
2. Frontend envia peticion GET a /api/tipo-cambio
3. Backend construye y envia peticion SOAP al API del Banguat
4. Backend recibe y parsea la respuesta XML
5. Backend guarda la consulta en la base de datos
6. Backend retorna los datos al frontend en formato JSON
7. Frontend actualiza la interfaz con los datos recibidos
8. Frontend actualiza el historial consultando /api/historial

## Manejo de Errores

- Validacion de respuestas del API
- Mensajes de error claros para el usuario
- Manejo de errores de conexion
- Validacion de datos en el frontend

## Consideraciones de Desarrollo

### Decision de Tecnologias

- **Node.js y Express**: Permiten crear un servidor ligero y eficiente para manejar peticiones HTTP
- **SQLite**: Base de datos embebida que no requiere instalacion adicional ni configuracion compleja
- **Vanilla JavaScript**: No se requieren frameworks pesados para la funcionalidad deseada
- **xml2js**: Libreria especializada en parseo de XML, esencial para manejar respuestas SOAP

### Ventajas del Diseño

- Aplicacion ligera y rapida
- Facil de instalar y ejecutar
- No requiere configuracion de base de datos externa
- Interfaz responsiva y moderna
- Separacion clara entre frontend y backend

## Video Demostrativo
