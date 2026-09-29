// Seleciona todos os containers externos que englobam a galeria e os controles
const containersGaleria = document.querySelectorAll('.galeria-externa');

containersGaleria.forEach(container => {
    // Seleciona os elementos específicos dentro deste container atual
    const slider = container.querySelector('.galeria-scroll');
    const barra = container.querySelector('.barra-fundo');
    const indicador = container.querySelector('.barra-progresso');

    let isDown = false;
    let isDraggingBar = false;
    let startX, scrollLeft, startXBar, startLeft;

    // --- FUNÇÃO DE ATUALIZAÇÃO ---
    const updateProgress = () => {
        const barraWidth = barra.clientWidth;
        const indicadorWidth = indicador.clientWidth;
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        
        if (maxScroll <= 0) return; // Evita divisão por zero

        const scrollRatio = slider.scrollLeft / maxScroll;
        const left = scrollRatio * (barraWidth - indicadorWidth);
        indicador.style.left = left + "px";
    };

    // --- EVENTOS DE ARRASTAR FOTOS (MOUSE) ---
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    // Usamos window para o mouseup garantir que pare mesmo se soltar fora da div
    window.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; 
        slider.scrollLeft = scrollLeft - walk;
        updateProgress();
    });

    slider.addEventListener('scroll', updateProgress);

    // --- EVENTOS DE ARRASTAR A BARRA AZUL ---
    indicador.addEventListener('mousedown', (e) => {
        isDraggingBar = true;
        startXBar = e.clientX;
        startLeft = indicador.offsetLeft;
        document.body.style.userSelect = "none";
        e.stopPropagation(); // Impede que o clique dispare eventos no slider
    });

    window.addEventListener('mouseup', () => {
        isDraggingBar = false;
        document.body.style.userSelect = "auto";
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDraggingBar) return;

        const dx = e.clientX - startXBar;
        const barraWidth = barra.clientWidth;
        const indicadorWidth = indicador.clientWidth;
        const maxLeft = barraWidth - indicadorWidth;

        let newLeft = startLeft + dx;

        // Limites da barra
        if (newLeft < 0) newLeft = 0;
        if (newLeft > maxLeft) newLeft = maxLeft;

        indicador.style.left = newLeft + "px";

        // Converter posição da barra em scroll do slider
        const scrollRatio = newLeft / maxLeft;
        slider.scrollLeft = scrollRatio * (slider.scrollWidth - slider.clientWidth);
    });

    // Clique direto na barra para pular para posição
    barra.addEventListener('mousedown', (e) => {
        if (e.target === indicador) return; // Se clicou no indicador, o mousedown dele resolve
        const rect = barra.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const newLeft = clickX - (indicador.clientWidth / 2);
        
        const maxLeft = barra.clientWidth - indicador.clientWidth;
        const finalLeft = Math.max(0, Math.min(newLeft, maxLeft));
        
        const scrollRatio = finalLeft / maxLeft;
        slider.scrollLeft = scrollRatio * (slider.scrollWidth - slider.clientWidth);
        updateProgress();
    });
});