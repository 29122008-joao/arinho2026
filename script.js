// --- SISTEMA DE TELEMETRIA DINÂMICA (REAL-TIME) ---

function simularTelemetriaParana() {
    
    // 1. Mudança constante no volume total produzido (simulando sensores de pesagem contínua)
    const elementProduction = document.getElementById('total-production');
    if (elementProduction) {
        // Extrai o valor numérico puro
        let currentVol = parseInt(elementProduction.innerText.replace(/\D/g, ''));
        // Incrementa um valor aleatório de colheita acumulada
        currentVol += Math.floor(Math.random() * 80) + 15;
        // Formata novamente para padrão de exibição
        elementProduction.innerText = currentVol.toLocaleString('pt-BR') + ' kg';
    }

    // 2. Oscilação controlada do Índice Retido de Carbono (Sustentabilidade)
    const elementCarbon = document.getElementById('carbon-sequestration');
    if (elementCarbon) {
        let currentCarbon = parseFloat(elementCarbon.innerText);
        // Pequena variação para mais ou para menos nas casas decimais
        currentCarbon += (Math.random() * 0.1 - 0.04);
        elementCarbon.innerText = currentCarbon.toFixed(1) + ' t';
    }

    // 3. Pequenas variações na resposta do NDVI (Saúde das Folhas por Imagem de Satélite)
    const elementNdvi = document.getElementById('ndvi-health');
    if (elementNdvi) {
        let currentNdvi = parseFloat(elementNdvi.innerText);
        // Varia minimamente para simular a passagem de nuvens ou leitura em tempo real
        currentNdvi += (Math.random() * 0.02 - 0.01);
        // Garante travar dentro de um teto realista estável
        if (currentNdvi > 0.95) currentNdvi = 0.95;
        if (currentNdvi < 0.78) currentNdvi = 0.78;
        
        elementNdvi.innerText = currentNdvi.toFixed(2);
    }
}

// Inicializa a varredura a cada 2.5 segundos
setInterval(simularTelemetriaParana, 2500);