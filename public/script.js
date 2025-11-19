let tipoCambioActual = null;

document.getElementById('btnConsultar').addEventListener('click', consultarTipoCambio);
document.getElementById('inputDolares').addEventListener('input', convertirDolaresAQuetzales);
document.getElementById('inputQuetzales').addEventListener('input', convertirQuetzalesADolares);

async function consultarTipoCambio() {
    const btn = document.getElementById('btnConsultar');
    const resultadoDiv = document.getElementById('resultadoConsulta');
    
    btn.disabled = true;
    btn.textContent = 'Consultando...';
    
    resultadoDiv.innerHTML = '<p class="info-text">Consultando el API del Banco de Guatemala...</p>';
    
    try {
        const response = await fetch('http://localhost:3000/api/tipo-cambio');
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        tipoCambioActual = parseFloat(data.tipoCambio);
        
        resultadoDiv.innerHTML = `
            <div class="resultado-data">
                <p class="fecha-consultada">Consultado: ${formatearFecha(data.fechaConsulta)}</p>
                <p class="tipo-cambio-valor">Q ${parseFloat(data.tipoCambio).toFixed(2)}</p>
                <p class="referencia-usd">1 USD = ${parseFloat(data.tipoCambio).toFixed(2)} GTQ</p>
                <p class="fecha-consultada">Fecha del tipo de cambio: ${formatearFecha(data.fechaTipoCambio)}</p>
            </div>
        `;
        
        actualizarCalculadora();
        cargarHistorial();
        
    } catch (error) {
        resultadoDiv.innerHTML = `<p class="error-message">Error al consultar: ${error.message}</p>`;
    } finally {
        btn.disabled = false;
        btn.textContent = 'Consultar Tipo de Cambio';
    }
}

function convertirDolaresAQuetzales() {
    const dolares = parseFloat(document.getElementById('inputDolares').value) || 0;
    if (tipoCambioActual) {
        document.getElementById('outputQuetzales').value = (dolares * tipoCambioActual).toFixed(2);
    }
}

function convertirQuetzalesADolares() {
    const quetzales = parseFloat(document.getElementById('inputQuetzales').value) || 0;
    if (tipoCambioActual) {
        document.getElementById('outputDolares').value = (quetzales / tipoCambioActual).toFixed(2);
    }
}

function actualizarCalculadora() {
    const notaCalc = document.getElementById('notaCalculadora');
    if (tipoCambioActual) {
        notaCalc.textContent = `Tipo de cambio actual: Q ${tipoCambioActual.toFixed(2)}`;
        notaCalc.style.color = '#38a169';
        notaCalc.style.fontWeight = '600';
    }
}

async function cargarHistorial() {
    try {
        const response = await fetch('http://localhost:3000/api/historial');
        const historial = await response.json();
        
        const historialContainer = document.getElementById('historialContainer');
        
        if (historial.length === 0) {
            historialContainer.innerHTML = '<p class="info-text">No hay consultas realizadas todavia</p>';
            return;
        }
        
        historialContainer.innerHTML = historial.map(item => `
            <div class="historial-item">
                <div class="historial-header">
                    <span class="historial-fecha">${formatearFechaCompleta(item.fecha_consulta)}</span>
                    <span class="historial-tipo-cambio">Q ${parseFloat(item.tipo_cambio).toFixed(2)}</span>
                </div>
                <div class="historial-details">
                    <div class="historial-detail">
                        <strong>ID</strong>
                        <span>${item.id}</span>
                    </div>
                    <div class="historial-detail">
                        <strong>Fecha Tipo Cambio</strong>
                        <span>${formatearFecha(item.fecha_tipo_cambio)}</span>
                    </div>
                    <div class="historial-detail">
                        <strong>Metodo API</strong>
                        <span>${item.origen_api}</span>
                    </div>
                    <div class="historial-detail">
                        <strong>Monto</strong>
                        <span>Q ${parseFloat(item.tipo_cambio).toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error al cargar historial:', error);
    }
}

function formatearFecha(fecha) {
    const date = new Date(fecha);
    const dia = String(date.getDate()).padStart(2, '0');
    const mes = String(date.getMonth() + 1).padStart(2, '0');
    const anio = date.getFullYear();
    return `${dia}/${mes}/${anio}`;
}

function formatearFechaCompleta(fecha) {
    const date = new Date(fecha);
    const dia = String(date.getDate()).padStart(2, '0');
    const mes = String(date.getMonth() + 1).padStart(2, '0');
    const anio = date.getFullYear();
    const horas = String(date.getHours()).padStart(2, '0');
    const minutos = String(date.getMinutes()).padStart(2, '0');
    return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
}

function actualizarReloj() {
    const ahora = new Date();
    
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const fechaFormateada = ahora.toLocaleDateString('es-GT', opciones);
    
    const horas = String(ahora.getHours()).padStart(2, '0');
    const minutos = String(ahora.getMinutes()).padStart(2, '0');
    const segundos = String(ahora.getSeconds()).padStart(2, '0');
    const horaFormateada = `${horas}:${minutos}:${segundos}`;
    
    document.getElementById('relojFecha').textContent = fechaFormateada;
    document.getElementById('relojHora').textContent = horaFormateada;
}

setInterval(actualizarReloj, 1000);

window.addEventListener('load', () => {
    actualizarReloj();
    cargarHistorial();
});
