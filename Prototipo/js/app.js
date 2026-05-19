// js/app.js

document.addEventListener('DOMContentLoaded', function() {
    
    // Configuración del Gráfico (Chart.js)
    const ctx = document.getElementById('predictionChart').getContext('2d');
    
    // Datos Dummy (Mock) simulando las predicciones de la LSTM vs lo Real
    const labels = ['09:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30'];
    const realData = [130.5, 131.2, 129.8, 132.0, 133.5, 134.1, null]; // El último es el futuro a predecir
    const predData = [130.1, 131.0, 130.0, 131.5, 133.2, 134.0, 134.5]; // La última es la predicción (134.50)

    const chartConfig = {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Precio Real',
                    data: realData,
                    borderColor: '#3b82f6', // blue-500
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#3b82f6',
                    pointRadius: 4,
                    fill: false,
                    tension: 0.3 // curva suave
                },
                {
                    label: 'Predicción LSTM',
                    data: predData,
                    borderColor: '#2dd4bf', // teal-400
                    backgroundColor: 'rgba(45, 212, 191, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5], // Línea punteada
                    pointBackgroundColor: '#2dd4bf',
                    pointRadius: 4,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // La leyenda la hice con HTML arriba
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#374151',
                    borderWidth: 1
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        color: '#f3f4f6'
                    },
                    suggestedMin: 125,
                    suggestedMax: 140
                }
            }
        }
    };

    let predictionChart = new Chart(ctx, chartConfig);

    // Lógica del botón de analizar (simulación)
    const btnAnalyze = document.getElementById('analyze-btn');
    const tickerSelect = document.getElementById('ticker-select');
    
    btnAnalyze.addEventListener('click', () => {
        const selectedTicker = tickerSelect.value;
        const originalText = btnAnalyze.innerHTML;
        
        // Simular carga
        btnAnalyze.innerHTML = `<svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Calculando...`;
        btnAnalyze.disabled = true;

        setTimeout(() => {
            // Actualizar valores fake dependiendo del ticker
            const metricNext = document.getElementById('metric-next');
            if(selectedTicker === 'AAPL') metricNext.innerText = '$175.24';
            if(selectedTicker === 'GOOG') metricNext.innerText = '$138.90';
            if(selectedTicker === 'MSFT') metricNext.innerText = '$415.10';
            if(selectedTicker === 'NVDA') metricNext.innerText = '$134.50';

            // Restaurar botón
            btnAnalyze.innerHTML = originalText;
            btnAnalyze.disabled = false;
        }, 1500); // 1.5s delay
    });

});
