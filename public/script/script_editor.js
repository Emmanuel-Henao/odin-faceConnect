function añadirImagen(entrada) {
    const avatar     = document.getElementById('avatar');

    const archivo = entrada.files[0];

    if (archivo){
        const lector = new FileReader();
        lector.onload = function(e) {
            avatar.src= e.target.result;
        };
        lector.readAsDataURL(archivo)
    }
}