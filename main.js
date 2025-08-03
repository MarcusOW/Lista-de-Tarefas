$('.botao').click(function(e) {
    e.preventDefault();
    const texto = $('.caixa').val().trim();
    if (texto ==='') {
        return;
    }
    const novoItem = $('<li>').text(texto)

    $('.lista').append(novoItem);
    $('.caixa').val('');
})

$('.lista').on('click', 'li', function() {
    $(this).toggleClass('riscar'); 
})  