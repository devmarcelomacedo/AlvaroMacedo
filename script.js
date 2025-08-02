document.addEventListener('DOMContentLoaded', () => {
    const btnAniversario = document.getElementById('btnAniversario');
    const fotoPai = document.getElementById('fotoPai');

    btnAniversario.addEventListener('click', () => {
        // Remove a classe 'hidden' para mostrar a foto
        fotoPai.classList.remove('hidden');
        
        // Adiciona a classe 'piscando' para iniciar a animação
        fotoPai.classList.add('piscando');
        
        // Opcional: Desabilita o botão após o clique para evitar múltiplos cliques
        btnAniversario.disabled = true;
        btnAniversario.textContent = "Álvaro Macedo!";
    });
});