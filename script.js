// CONFIGURAÇÃO PRINCIPAL
const canvas = document.getElementById('logoCanvas');
const ctx = canvas.getContext('2d');
const elementos = {
    textoLogo: document.getElementById('textoLogo'),
    corLogo: document.getElementById('corLogo'),
    fonteLogo: document.getElementById('fonteLogo'),
    estiloLogo: document.getElementById('estiloLogo'),
    btnDownload: document.getElementById('btnDownload'),
    btnPremium: document.getElementById('btnPremium'),
    upsellPopup: document.getElementById('upsellPopup'),
    salesCounter: document.getElementById('salesCounter'),
    contadorVendas: document.getElementById('contadorVendas')
};

// CONFIGURAÇÃO DO WHATSAPP
const numeroWhatsApp = "5575987081502"; // ⭐ SEU NÚMERO AQUI!

// CONTADOR DE VENDAS (PSICOLÓGICO)
function atualizarContadorVendas() {
    const vendasHoje = Math.floor(Math.random() * 8) + 3;
    elementos.contadorVendas.textContent = vendasHoje;
}

// FUNÇÃO PRINCIPAL PARA DESENHAR LOGO
function desenharLogo() {
    const texto = elementos.textoLogo.value || 'MINHA MARCA | SLOGAN AQUI';
    const cor = elementos.corLogo.value;
    const fonte = elementos.fonteLogo.value;
    const estilo = elementos.estiloLogo.value;
    
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // ESTILO: LOGO COM SLOGAN
    if (estilo === 'logoname') {
        // Separar nome e slogan (usa "|" como separador)
        const partes = texto.split('|');
        const nomeEmpresa = partes[0]?.trim() || 'LOGONAME';
        const slogan = partes[1]?.trim() || 'YOUR SLOGAN HERE';
        
        // Configurações para o nome
        ctx.font = `bold 32px ${fonte}`;
        ctx.fillStyle = cor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Desenhar nome da empresa
        const x = canvas.width / 2;
        const yNome = canvas.height / 2 - 15;
        ctx.fillText(nomeEmpresa.toUpperCase(), x, yNome);
        
        // Configurações para o slogan
        ctx.font = `300 14px ${fonte}`;
        ctx.fillStyle = cor;
        ctx.textAlign = 'center';
        
        // Desenhar slogan
        const ySlogan = canvas.height / 2 + 15;
        ctx.fillText(slogan.toUpperCase(), x, ySlogan);
        
        return;
    }
    
    // ESTILOS EXISTENTES
    let fontSize = 40;
    let fontStyle = 'bold';
    
    switch(estilo) {
        case 'moderno':
            fontSize = 36;
            fontStyle = '600';
            break;
        case 'elegante':
            fontSize = 32;
            fontStyle = '300';
            break;
    }
    
    ctx.font = `${fontStyle} ${fontSize}px ${fonte}`;
    ctx.fillStyle = cor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const x = canvas.width / 2;
    const y = canvas.height / 2;
    
    switch(estilo) {
        case 'moderno':
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
            break;
        case 'elegante':
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 0.5;
            ctx.strokeText(texto, x, y);
            break;
    }
    
    ctx.fillText(texto, x, y);
    
    // Resetar sombras
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

// FUNÇÃO PARA BAIXAR O LOGO
function baixarLogo() {
    try {
        const link = document.createElement('a');
        const texto = elementos.textoLogo.value || 'marca';
        const nomeArquivo = texto.split('|')[0]?.trim().toLowerCase().replace(/\s+/g, '-') || 'logo';
        
        link.download = `logo-${nomeArquivo}.png`;
        link.href = canvas.toDataURL('image/png', 1.0);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Feedback visual
        elementos.btnDownload.textContent = '✅ Baixado!';
        setTimeout(() => {
            elementos.btnDownload.textContent = '📥 Download Grátis';
        }, 2000);
        
        // Mostrar upsell após download
        setTimeout(mostrarUpsell, 1000);
        
    } catch (error) {
        alert('Erro ao baixar o logo. Tente novamente.');
        console.error('Erro no download:', error);
    }
}

// SISTEMA DE UPSELL
function mostrarUpsell() {
    elementos.upsellPopup.style.display = 'flex';
}

function fecharUpsell() {
    elementos.upsellPopup.style.display = 'none';
}

function comprarUpsell() {
    const texto = elementos.textoLogo.value || 'MINHA MARCA';
    const cor = elementos.corLogo.value;
    const fonte = elementos.fonteLogo.value;
    const estilo = elementos.estiloLogo.value;
    
    const mensagem = `💰 QUERO A OFERTA ESPECIAL! (R$ 47)\n\n` +
                    `📋 Detalhes do Logo:\n` +
                    `• Texto: ${texto}\n` +
                    `• Cor: ${cor}\n` +
                    `• Fonte: ${fonte}\n` +
                    `• Estilo: ${estilo}\n\n` +
                    `🎁 Inclui:\n` +
                    `• Logo em alta resolução\n` +
                    `• 5 mockups profissionais\n` +
                    `• Cartão de visita digital\n` +
                    `• Garantia de 7 dias`;
    
    abrirWhatsApp(mensagem);
    fecharUpsell();
}

// SERVIÇO PREMIUM
function solicitarPremium() {
    const texto = elementos.textoLogo.value || 'MINHA MARCA';
    const cor = elementos.corLogo.value;
    const fonte = elementos.fonteLogo.value;
    const estilo = elementos.estiloLogo.value;
    
    const mensagem = `💎 QUERO A VERSÃO PREMIUM! (R$ 15)\n\n` +
                    `📋 Detalhes:\n` +
                    `• Texto: ${texto}\n` +
                    `• Cor: ${cor}\n` +
                    `• Fonte: ${fonte}\n` +
                    `• Estilo: ${estilo}\n\n` +
                    `✨ Versão Premium inclui:\n` +
                    `• Logo sem marca d'água\n` +
                    `• Arquivo em alta qualidade\n` +
                    `• Suporte por email`;
    
    abrirWhatsApp(mensagem);
}

// FUNÇÃO PARA ABRIR WHATSAPP
function abrirWhatsApp(mensagem) {
    const nomeSite = "LogoFácil";
    const mensagemCompleta = `${mensagem}\n\n💡 Site: ${window.location.href}\n📱 Via: ${nomeSite}`;
    const textoCodificado = encodeURIComponent(mensagemCompleta);
    const url = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;
    window.open(url, '_blank');
    
    // Atualizar contador de vendas (psicológico)
    const vendasAtuais = parseInt(elementos.contadorVendas.textContent);
    elementos.contadorVendas.textContent = vendasAtuais + 1;
}

// SISTEMA DE MOCKUPS (SIMULAÇÃO)
function gerarMockup(tipo) {
    alert(`🎨 Mockup ${tipo} gerado com sucesso!\n\nEm breve implementaremos a visualização real dos mockups!`);
    
    // Em uma versão futura, isso geraria imagens reais
    // do logo aplicado em camisetas, canecas, etc.
}

// FILTRO DE PORTFÓLIO
function filtrarPortfolio(categoria) {
    const itens = document.querySelectorAll('.portfolio-item');
    const botoes = document.querySelectorAll('.filter-btn');
    
    // Atualizar botões ativos
    botoes.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(categoria)) {
            btn.classList.add('active');
        }
    });
    
    // Filtrar itens
    itens.forEach(item => {
        if (categoria === 'todos' || item.dataset.category === categoria) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

// OFERTA RELÂMPAGO (APÓS 30 SEGUNDOS)
function iniciarOfertaRelampago() {
    setTimeout(() => {
        if (confirm("🔥 OFERTA RELÂMPAGO!\n\nLogo Premium + Mockups por apenas R$ 67 (50% OFF)\n\nQuer aproveitar essa oferta exclusiva?")) {
            abrirWhatsApp("🚨 QUERO A OFERTA RELÂMPAGO! - Logo Premium + Mockups por R$ 67");
        }
    }, 30000);
}

// EVENT LISTENERS
elementos.textoLogo.addEventListener('input', desenharLogo);
elementos.corLogo.addEventListener('input', desenharLogo);
elementos.fonteLogo.addEventListener('change', desenharLogo);
elementos.estiloLogo.addEventListener('change', desenharLogo);
elementos.btnDownload.addEventListener('click', baixarLogo);
elementos.btnPremium.addEventListener('click', solicitarPremium);

// Fechar upsell ao clicar fora
document.addEventListener('click', (e) => {
    if (e.target === elementos.upsellPopup) {
        fecharUpsell();
    }
});

// INICIALIZAÇÃO
window.addEventListener('load', function() {
    desenharLogo();
    atualizarContadorVendas();
    iniciarOfertaRelampago();
    
    // Animar entrada das seções
    document.querySelectorAll('section').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            section.style.transition = 'all 0.6s ease';
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// EFEITO DE DIGITAÇÃO NO HEADER
function efeitoDigitacao() {
    const subtitulo = document.querySelector('header p');
    const textoOriginal = subtitulo.textContent;
    subtitulo.textContent = '';
    
    let i = 0;
    const timer = setInterval(() => {
        if (i < textoOriginal.length) {
            subtitulo.textContent += textoOriginal.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, 50);
}

// Iniciar efeito quando a página carregar
window.addEventListener('load', efeitoDigitacao);

// TRACKING DE EVENTOS (SIMPLIFICADO)
function trackEvent(categoria, acao, rotulo) {
    console.log('Event tracked:', { categoria, acao, rotulo });
    // Aqui você integraria com Google Analytics
    // gtag('event', acao, { 'event_category': categoria, 'event_label': rotulo });
}

// Track downloads
elementos.btnDownload.addEventListener('click', () => {
    trackEvent('logo', 'download', 'gratis');
});

// Track clicks no WhatsApp
document.querySelectorAll('.btn-whatsapp').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const servico = e.target.textContent.includes('R$') ? 
            e.target.textContent.match(/R\$\s*\d+/)[0] : 'servico';
        trackEvent('venda', 'whatsapp_click', servico);
    });
});
