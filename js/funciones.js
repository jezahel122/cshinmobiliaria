// BOTON ENVIAR
var botonEnviar = document.getElementById('enviar');

botonEnviar.onclick = function() {
    alert('Solicitud enviada');
};


// BOTON BUSCAR
var botonBuscar = document.getElementById('buscar');

botonBuscar.onclick = function() {

    var zona = document.getElementById('filtrozonas').value;
    var tipo = document.getElementById('filtrotipo').value;
    var presupuesto = document.getElementById('filtropresupuesto').value;

    var propiedades = document.getElementsByClassName('propiedad');

    var i = 0;

    while (i < propiedades.length) {

        var item = propiedades[i];

        var zonaItem = item.getAttribute('data-zona');
        var tipoItem = item.getAttribute('data-tipo');
        var precioItem = item.getAttribute('data-precio');

        var mostrar = true;

        // FILTRO ZONA
        if (zona != "") {
            if (zonaItem != zona) {
                mostrar = false;
            }
        }

        // FILTRO TIPO
        if (tipo != "") {
            if (tipoItem != tipo) {
                mostrar = false;
            }
        }

        // FILTRO PRECIO
        if (presupuesto != "") {
            if (parseInt(precioItem) > parseInt(presupuesto)) {
                mostrar = false;
            }
        }

        // MOSTRAR O OCULTAR
        if (mostrar == true) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

        i = i + 1;
    }

    document.getElementById('propiedades').scrollIntoView();
};