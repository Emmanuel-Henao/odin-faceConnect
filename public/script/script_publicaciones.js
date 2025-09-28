function prueba (event) {
    const imagen = document.querySelector('.imagen');
    imagen.textContent= '';
    const entrada_img = event.target;
    const vista_img = document.createElement('img');
    vista_img.className= 'vista_imagen';

    const archivo = entrada_img.files[0];

    if (archivo) {
        const lector  = new FileReader();
        lector.onload = function(e) {
            vista_img.src = e.target.result;
        }
        lector.readAsDataURL(archivo);
    }

    imagen.append(vista_img)
}

function limpiar_entrada(){
    const frase = document.querySelector('.frase');
    frase.value='';
}