async function elementosAlCargar(){
    const res  = await fetch('/api/posts');
    const data = await res.json();
    
    data.forEach(user => {
    const contenido = document.querySelector('.contenido');
    const div_padre     = document.createElement('div');
    div_padre.className = 'contenedor_publicacion';

// ----------------------------------------------------------------------------

    const div1     = document.createElement('div');
    div1.className = 'usurio_publicacion';

    const div_contenedor   = document.createElement('div');
    const img              = document.createElement('img');
    img.src= user.avatar;
    const p_1              = document.createElement('p');
    p_1.textContent        = user.usuario;
    const p_fecha          = document.createElement('p');
    p_fecha.textContent    = new Date(user.creado_en).toLocaleDateString();
    div_contenedor.appendChild(img)
    div_contenedor.appendChild(p_1)
    div_contenedor.appendChild(p_fecha)
    const div_opciones     = document.createElement('div');
    div_opciones.className = 'publicacion_opciones';
    const btn = document.createElement('button');
    btn.textContent= '...';
    div_opciones.appendChild(btn)
    div1.appendChild(div_contenedor);
    div1.appendChild(div_opciones)

// ----------------------------------------------------------------------------

    const div2     = document.createElement('div');
    div2.className = 'publicacion';

    if (user.texto != 'vacio') {
        div2.textContent = user.texto.toUpperCase();
    };

    if (user.imagen != 'vacio') {
    const img_publicacion = document.createElement('img');
    img_publicacion.src= user.imagen;
    div2.style.background=  'transparent';
    div2.appendChild(img_publicacion)
    }
    
// ----------------------------------------------------------------------------

    const div3     = document.createElement('div');
    div3.classList = 'usuario_interacion';
    const svgns         = "http://www.w3.org/2000/svg";

    const div_interacio_1 = document.createElement('div');
    const svg_1           = document.createElementNS(svgns, "svg");
    svg_1.setAttribute("viewBox", "0 0 24 24");
    const path_1          = document.createElementNS(svgns, "path");
    path_1.setAttribute("d",
    `M23,10C23,8.89 22.1,8 21,8H14.68L15.64,3.43C15.66,3.33 15.67,3.22 15.67,3.11C15.67,2.7 15.5,2.32 15.23,
    2.05L14.17,1L7.59,7.58C7.22,7.95 7,8.45 7,9V19A2,2 0 0,0 9,21H18C18.83,21 19.54,20.5 19.84,19.78L22.86,
    12.73C22.95,12.5 23,12.26 23,12V10M1,21H5V9H1V21Z`)
    const p_likes         = document.createElement('p')
    p_likes.textContent   = 'Likes';
    svg_1.appendChild(path_1);
    div_interacio_1.appendChild(svg_1)
    div_interacio_1.appendChild(p_likes)

    let anular_like = 0;
    div_interacio_1.addEventListener('click', () => {
        if (anular_like == 0){
            svg_1.style.fill= 'green';
            anular_like = 1;
        } else {
            svg_1.style.fill= "var(--color-text-pricipal)";
            anular_like = 0;
        }
        
    })

    div3.appendChild(div_interacio_1)

    const div_interacio_2    = document.createElement('div');
    const svg_2              = document.createElementNS(svgns, "svg");
    svg_2.setAttribute("viewBox", "0 0 24 24");
    const path_2             = document.createElementNS(svgns, "path");
    path_2.setAttribute("d", 
    `M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,
    21.71C10,21.9 9.75,22 9.5,22V22H9M10,16V19.08L13.08,16H20V4H4V16H10Z`)
    const p_comentario       = document.createElement('p');
    p_comentario.textContent = 'Comentario';
    svg_2.appendChild(path_2)
    div_interacio_2.appendChild(svg_2)
    div_interacio_2.appendChild(p_comentario)

    div3.appendChild(div_interacio_2)

    const div_interacio_3   = document.createElement('div');
    const svg_3             = document.createElementNS(svgns, 'svg');
    svg_3.setAttribute('viewBox', '0 0 24 24');
    const path_3            = document.createElementNS(svgns, 'path');
    path_3.setAttribute("d",
    `M14,5V9C7,10 4,15 3,20C5.5,16.5 9,14.9 14,14.9V19L21,12L14,5M16,9.83L18.17,12L16,14.17V12.9H14C11.93,
    12.9 10.07,13.28 8.34,13.85C9.74,12.46 11.54,11.37 14.28,11L16,10.73V9.83Z`)
    const p_compartir       = document.createElement('p');
    p_compartir.textContent = 'Compartir';
    svg_3.appendChild(path_3);
    div_interacio_3.appendChild(svg_3);
    div_interacio_3.appendChild(p_compartir);

    div3.appendChild(div_interacio_3)

// ----------------------------------------------------------------------------

    div_padre.appendChild(div1)
    div_padre.appendChild(div2)
    div_padre.appendChild(div3)
    contenido.appendChild(div_padre)
    })
}

function url_text(){window.open('/text', '_self')}
function url_imagen(){window.open('/imagen', '_self')}
function url_editor(){window.open('/editor', '_self')}