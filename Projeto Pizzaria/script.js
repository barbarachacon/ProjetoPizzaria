document.getElementById('pedidoForm').addEventListener('submit', function (e) {
    e.preventDefault();  // Previne o envio padrão

    const formData = new FormData(this);
    const params = new URLSearchParams();

    // Importante: os checkbox de sabores podem ter vários selecionados,
    // então precisamos pegar todos e adicionar na URL

    const sabores = document.querySelectorAll('input[name="sabor"]:checked');
    sabores.forEach(sabor => {
        params.append('sabor', sabor.value);
    });

    // Para os inputs de borda e bebida (radio), só um pode ser selecionado
    const borda = document.querySelector('input[name="borda"]:checked');
    if (borda) params.append('borda', borda.value);

    const bebida = document.querySelector('input[name="bebida"]:checked');
    if (bebida) params.append('bebida', bebida.value);

    // Redireciona para pedido.html com os parâmetros na URL
    window.location.href = `pedido.html?${params.toString()}`;
});
