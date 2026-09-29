document.addEventListener('DOMContentLoaded', () => {
    const pins = document.querySelectorAll('.pin');

    pins.forEach(pin => {
        pin.addEventListener('click', function(event) {
            // Impede que o clique no pin se propague e ative o fechamento global
            event.stopPropagation(); 
            
            // Fecha todos os outros popups antes de abrir este
            pins.forEach(p => {
                if (p !== this) p.classList.remove('ativo');
            });

            // Abre ou fecha o popup que foi clicado
            this.classList.toggle('ativo');
        });
    });

    // Se o usuário clicar em qualquer outro lugar da tela, fecha os popups
    document.addEventListener('click', () => {
        pins.forEach(p => p.classList.remove('ativo'));
    });
    
    // Impede que clicar DENTRO do balão faça ele se fechar sozinho
    const popups = document.querySelectorAll('.popup');
    popups.forEach(popup => {
        popup.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    });
});