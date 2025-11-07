//DISEÑO WEB HTML OCULTAR
function ocultarSecciones() {
    let secciones = document.querySelectorAll(".seccion");
    for (let i = 0; i < secciones.length; i++) {
        const seccion = secciones[i];
        seccion.style.display = "none";
    }
}

let botones = document.querySelectorAll(".btn");
for (let i = 0; i < botones.length; i++) {
    const boton = botones[i];
    boton.addEventListener("click", mostrarSeccion);
}

cambiarSeccion("seccionInicio");

function mostrarSeccion() {

    let idBoton = this.getAttribute("id");
    let idSeccion = idBoton.charAt(3).toLowerCase() + idBoton.slice(4);
    cambiarSeccion(idSeccion);
}

function cambiarSeccion(nuevaSeccion) {
    ocultarSecciones()
    document.querySelector("#" + nuevaSeccion).style.display = "block";
}

function mostrarBotones(tipo) { // segun el tipo de usuario lo que le aparece
    let todosBotones = document.querySelectorAll(".btn");
    for (let i = 0; i < todosBotones.length; i++) {
        const boton = todosBotones[i];
        boton.style.display = "none";
    }
    let botonesMostrar = document.querySelectorAll("." + tipo);
    for (let i = 0; i < botonesMostrar.length; i++) {
        const boton = botonesMostrar[i];
        boton.style.display = "block";
    }

}
// Cenistas
document.querySelector('#btnCensista').addEventListener('click', function () {
    cambiarSeccion("seccionRegistro");
});


// Comenzar CENSO (Invitado)
document.querySelector('#btnComenzarCenso').addEventListener('click', function () {
    cambiarSeccion("seccionInvitado");

});


/*   document.querySelector('#btnIngresar').addEventListener('click', function () {
    cambiarSeccion("seccionCenso");
});  */


let censistas = [];

class censista {

    constructor(Unnombre, Unusuario, Unacontrasenia) {

        this.nombre = Unnombre;
        this.usuario = Unusuario;
        this.contrasenia = Unacontrasenia;
    }

}

let censista1 = new censista("Juan Pérez", "censista1", "Nacional1899");
censistas.push(censista1);

let censista2 = new censista("Javier", "censista2", "Nacional1899");
censistas.push(censista2);

let censista3 = new censista("Manuel", "censista3", "Nacional1899");
censistas.push(censista2);

let censista4 = new censista("Gerardo", "censista4", "Nacional1899");
censistas.push(censista1);

let censista5 = new censista("Pedro", "censista5", "Nacional1899");
censistas.push(censista2);




document.querySelector("#btnRegistro").addEventListener('click', registroCensista);

function registroCensista() {

    let NuevoNombre = document.querySelector("#txtName").value;
    document.querySelector('#txtName').value = "";
    document.querySelector('#txtName').focus();

    let NuevoUsuario = document.querySelector("#txtUser").value;
    let minNuevoUsuario = NuevoUsuario.toLowerCase();
    document.querySelector('#txtUser').value = "";

    let NuevaContrasenia = document.querySelector("#txtClave").value;
    document.querySelector('#txtClave').value = "";

    let NuevoCensista = new censista(NuevoNombre, minNuevoUsuario, NuevaContrasenia);
    let aparecio = false;
    let contraseniaCorrecta = verificarContrasena(NuevaContrasenia);
    let nombreCorrecto = verificarNombre(NuevoNombre);
    let mensaje = "";

    if (NuevoNombre === "" || NuevaContrasenia === "" || NuevoUsuario === "") {
        document.querySelector("#parrafo").innerHTML = "Complete los campos para continuar";
        /* document.querySelector("#parrafo").innerHTML = ""; */
    }

    if (isNaN(minNuevoUsuario)) {
        for (i = 0; i < censistas.length; i++) {
            if (censistas[i].usuario === minNuevoUsuario) {
                aparecio = true
                break;
            }
        }
        if (nombreCorrecto === NuevoNombre && aparecio === false && contraseniaCorrecta === NuevaContrasenia) {
            censistas.push(NuevoCensista);
            document.querySelector("#parrafo").innerHTML = `Usuario ${NuevoUsuario} registrado con exito!`
            document.querySelector("#contraseña").style.display = "none"
            setTimeout(function () { //borra el parrafo en 3 segundos
                document.querySelector("#parrafo").innerHTML = "";
            }, 3000);

        }
        else if (contraseniaCorrecta != NuevaContrasenia) {
            document.querySelector("#parrafo").innerHTML = "Hubo un error en la contraseña ingresada, intente nuevamente."
        } else if (aparecio === true) {
            document.querySelector("#parrafo").innerHTML = "El nombre de usuario ingresado ya se encuentra registrado."

        }

    }
    console.log(censistas)



}


// crear inicio sesion para doc 
// La contraseña deberá tener un mínimo de 5 caracteres, contando
//con al menos una mayúscula, una minúscula y un número

function verificarContrasena(contrasena) {
    if (contrasena.length < 5) {
        return 'La contraseña debe tener al menos 5 caracteres';
    }

    let mensaje = 'La contraseña debe contener al menos una mayúscula, una minúscula y un número';
    let tieneMayuscula = false;
    let tieneMinuscula = false;
    let tieneNumero = false;

    for (let i = 0; i < contrasena.length; i++) {
        let caracter = contrasena.charAt(i);
        if (caracter >= 'A' && caracter <= 'Z') {
            tieneMayuscula = true;
        } else if (caracter >= 'a' && caracter <= 'z') {
            tieneMinuscula = true;
        } else if (caracter >= '0' && caracter <= '9') {
            tieneNumero = true;
        }
    }

    if (tieneMayuscula && tieneMinuscula && tieneNumero) {
        return contrasena;
    } else {
        return mensaje;
    }
}


function verificarNombre(nombre) {
    if (nombre.length === 0) {
        return 'El campo nombre no puede estar vacío';
    }

    let mensaje = 'El campo nombre solamente debe contener letras';

    for (let i = 0; i < nombre.length; i++) {
        let caracter = nombre.charAt(i);
        if (!(caracter >= 'A' && caracter <= 'Z') && !(caracter >= 'a' && caracter <= 'z')) {
            return mensaje;
        }
    }

    return nombre;
}

document.querySelector("#btnContinuar").addEventListener("click", cambioDeContrasenia);

function cambioDeContrasenia() {
  let nuevoNombreUsuario = document.querySelector("#txtUsuario").value;
  let nuevaContrasenia = document.querySelector("#txtContraseniaNueva").value;
  let confirmarContrasenia = document.querySelector("#txtConfirmarContrasenia").value;

  if (nuevaContrasenia === confirmarContrasenia) {
    let censistaEncontrado = null;

    for (let i = 0; i < censistas.length; i++) {
      if (censistas[i].usuario === nuevoNombreUsuario) {
        censistaEncontrado = censistas[i];
        break;
      }
    }

    if (censistaEncontrado !== null) {
      censistaEncontrado.contrasenia = nuevaContrasenia;
      document.querySelector("#pCambioContrasenia").innerHTML = "La contraseña fue modificada con éxito";
    } else {
      document.querySelector("#pCambioContrasenia").innerHTML = "No se encontró ningún censista con ese nombre de usuario";
    }
  } else {
    document.querySelector("#pCambioContrasenia").innerHTML = "Las contraseñas no coinciden";
  }
}
// Registro invitados 

document.querySelector("#btnIngresar").addEventListener('click', registroInvitado);

let cedulaCampo = ""

function registroInvitado() {
    let selectComenzarCenso = document.querySelector("#slcOpciones").value;
    cedulaCampo = document.querySelector("#txtUsuario").value;
    document.querySelector('#txtUsuario').value = "";
    document.querySelector('#txtUsuario').focus();
    let cedulaCorrecta = verificarCI(cedulaCampo);


    if (cedulaCampo === "") {
        document.querySelector("#pMensaje").innerHTML = "Ingrese un documento valido";
        return;
    }
    for (let i = 0; i < personasCensadas.length; i++) {
        if (personasCensadas[i].documento === cedulaCorrecta && personasCensadas[i].validacion === true) {
            document.querySelector("#pMensaje").innerHTML = "El documento ya se encuentra validado";
            return;
        }
    }

    if (selectComenzarCenso === "NC" || selectComenzarCenso === "MD") {

        if (cedulaCorrecta !== null) {
            let aparecio = false;
            for (let i = 0; i < personasCensadas.length; i++) {
                if (personasCensadas[i].documento === cedulaCorrecta) {
                    aparecio = true;
                    break;
                }
            }
            if (aparecio) {
                cambiarSeccion("seccionModificarDatos");
                let documento = document.querySelector("#txtDocumentoModificar").value;
                let personaEncontrada = null;
                for (let i = 0; i < personasCensadas.length; i++) {
                    if (personasCensadas[i].documento === cedulaCorrecta) {
                        personaEncontrada = personasCensadas[i];
                        break;
                    }
                }
                document.querySelector("#txtDocumentoModificar").disabled = true;

                // Mostrar los datos de la persona encontrada en el campo de texto
                if (personaEncontrada) {

                    document.querySelector("#txtNombreModificar").value = personaEncontrada.nombre;
                    document.querySelector("#txtApellidoModificar").value = personaEncontrada.apellido;
                    document.querySelector("#txtEdadModificar").value = personaEncontrada.edad;
                    document.querySelector("#txtDocumentoModificar").value = personaEncontrada.documento;
                    document.querySelector("#slcDptoModificar").value = personaEncontrada.depto;
                    document.querySelector("#slcOcupacionModificar").value = personaEncontrada.ocupacion;
                }

            } else {

                document.querySelector("#pMensaje").innerHTML = `Usuario ${cedulaCorrecta} registrado con éxito`;
                cambiarSeccion("seccionCenso");
                document.querySelector("#txtDocumento").value = cedulaCampo;
                document.querySelector("#txtDocumento").disabled = true;
                setTimeout(function () { //borra el parrafo en 3 segundos
                    document.querySelector("#pMensaje").innerHTML = "";
                }, 3000);
            }
        }
    } else if (selectComenzarCenso === "ED") {

        let Borrar = -1;

        for (let i = 0; i < personasCensadas.length; i++) {
            if (personasCensadas[i].documento === cedulaCampo) {
                Borrar = i;
                break;
            }
        }

        if (Borrar !== -1) {
            personasCensadas.splice(Borrar, 1);
            document.querySelector("#pMensaje").innerHTML = "Datos borrados exitosamente";
        } else {
            document.querySelector("#pMensaje").innerHTML = "No se encontró ninguna persona con ese documento";
        }

    } else {
        document.querySelector("#pMensaje").innerHTML = "Seleccione una opción válida";

    }
}


function verificarCI(cedula) {
    cedula = eliminarCaracter(cedula, "-");
    cedula = eliminarCaracter(cedula, ".");

    if (cedula.length < 7 || cedula.length > 8) {

        return null;

    } else if (cedula.length === 7) {
        cedula = "0" + cedula;
    }

    let codigo = "2987634";
    let acumulador = 0;
    let digitoVerificador = cedula.charAt(cedula.length - 1);

    for (let i = 0; i < cedula.length - 1; i++) {
        let multiplicacion = Number(cedula.charAt(i)) * Number(codigo.charAt(i));
        acumulador += multiplicacion;
    }

    let digitoCalculado = (10 - (acumulador % 10)) % 10;
    let esValida = Number(digitoVerificador) === digitoCalculado;

    return esValida ? cedula : null;
}

function eliminarCaracter(txt, letra) {
    let nuevoTxt = "";

    for (let i = 0; i < txt.length; i++) {
        if (txt.charAt(i) !== letra) {
            nuevoTxt += txt.charAt(i);
        }
    }

    return nuevoTxt;
}

// PERSONAS CENSADAS 

let personasCensadas = [];

class persona {

    constructor(unNombre, unApellido, unaEdad, unDocumento, unDepto, unaOcupacion, unaValidacion, UnaAsignacion, yaContado) {

        this.nombre = unNombre;
        this.apellido = unApellido;
        this.edad = unaEdad;
        this.documento = unDocumento;
        this.depto = unDepto;
        this.ocupacion = unaOcupacion;
        this.validacion = unaValidacion;
        this.Asignacion = UnaAsignacion;
        this.yaContado = yaContado;

    }


}

class censadasPorDepartamento {
    constructor(departamento) {
        this.departamento = departamento;
        this.cantidadPersonas = 0;
        this.cantidadEstudiantes = 0;
        this.noTrabajan = 0;
        this.depenINDE = 0;
        this.cantidadMenores = 0;
        this.cantidadMayores = 0;
    }
}

let arrayDepartamentosCantidadPersonasCensadas = [];
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("artigas"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("rocha"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("canelones"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("rivera"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("treinta y Tres"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("cerro largo"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("florida"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("flores"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("paysandu"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("salto"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("rio negro"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("colonia"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("durazno"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("lavalleja"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("maldonado"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("montevideo"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("san jose"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("soriano"));
arrayDepartamentosCantidadPersonasCensadas.push(new censadasPorDepartamento("tacuarembo"));



let persona1 = new persona("Juan", "Pérez", 30, "49484441", "maldonado", "est", true, null, false);
let persona2 = new persona("María", "López", 25, "48944614", "rocha", "noTr", false, null, false);
let persona3 = new persona("Mario", "Diaz", 89, "12365498", "rivera", "dep", false, null, false);
let persona4 = new persona("Gonzalo", "Peyre", 89, "97846512", "rivera", "ind", false, null, false);
let persona5 = new persona("Roberta", "López", 17, "48944654", "rocha", "noTr", true, null, false);



personasCensadas.push(persona1);
personasCensadas.push(persona2);
personasCensadas.push(persona3);
personasCensadas.push(persona4);
personasCensadas.push(persona5);



document.querySelector('#tblPersonas').innerHTML = "";
for (let i = 0; i < personasCensadas.length; i++) {
    let validacionStr;
    if (personasCensadas[i].validacion) {
        validacionStr = "Si";
    } else {
        validacionStr = "No";
    }
    document.querySelector('#tblPersonas').innerHTML +=
        `<tr>
                       <td>${personasCensadas[i].nombre}</td>
                       <td>${personasCensadas[i].apellido}</td>
                       <td>${personasCensadas[i].documento}</td>
                       <td>${validacionStr}</td>
                   </tr>`;
}





document.querySelector('#btnGuardar').addEventListener('click', guardarDatos);


function guardarDatos() {

    let nombreCampo = document.querySelector('#txtNombre').value;
    document.querySelector('#txtNombre').value = "";
    document.querySelector('#txtNombre').focus();

    let apellidoCampo = document.querySelector('#txtApellido').value;
    document.querySelector('#txtApellido').value = "";


    let edadCampo = Number(document.querySelector('#txtEdad').value);
    document.querySelector('#txtEdad').value = "";


    let documentoCampo = document.querySelector('#txtDocumento').value;
    document.querySelector('#txtDocumento').value = "";


    let deptoCampo = document.querySelector('#slcDpto').value;
    document.querySelector('#slcDpto').value = "sel";


    let ocupacionCampo = document.querySelector('#slcOcupacion').value;
    document.querySelector('#slcOcupacion').value = "sel2";
    let ValidacionInvitado = false;

    let nombreCorrecto = validarCampo(nombreCampo);
    let apellidoCorrecto = validarCampo(apellidoCampo);
    /*     let edadCorrecta = validarEdad(edadCampo); */
    let documentoCorrecto = verificarCI(documentoCampo)

    for (let i = 0; i < personasCensadas.length; i++) {
        let randomIndex = Math.floor(Math.random() * censistas.length);
        let censistaAsignado = censistas[randomIndex];

        let nuevaPersona = new persona(nombreCorrecto, apellidoCorrecto, edadCampo, documentoCorrecto, deptoCampo, ocupacionCampo, ValidacionInvitado, censistaAsignado, false);

        if (nombreCampo === "" || apellidoCampo === "") {
            document.querySelector("#p").innerHTML = "Debe completar los campos nombre y apellido";
        } else if (edadCampo < 0 || edadCampo > 130) {
            document.querySelector("#p").innerHTML = "La edad debe estar entre 0 y 130";
        }
        else if (isNaN(edadCampo)) {
            document.querySelector("#p").innerHTML = "La edad debe ser numerica.";

        }
        else if (documentoCampo === "") {
            document.querySelector("#p").innerHTML = "El campo documento no puede estar vacio";
        }
        else if (deptoCampo === "sel" || ocupacionCampo === "sel2") {
            document.querySelector("#p").innerHTML = "Debe seleccionar una opción";
        } else {
            let aparecio = false;
            for (let i = 0; i < personasCensadas.length; i++) {
                if (personasCensadas[i].documento === documentoCorrecto) {
                    aparecio = true;
                    break;
                }
            }
            if (aparecio === true) {
                document.querySelector("#p").innerHTML = `El documento ${documentoCorrecto} ya se encuentra ingresado en la base de datos`;

            } else if (documentoCorrecto === null) {

                document.querySelector("#p").innerHTML = `Ingrese un documento valido para continuar`;

            } else {
                personasCensadas.push(nuevaPersona);
                document.querySelector("#p").innerHTML = "Datos guardados con exito"
                cambiarSeccion("seccionAgradecimiento");


            }
        }

        console.log(personasCensadas);
    }
}

function validarCampo(texto) {
    if (texto.length === 0) {
        return 'El campo nombre no puede estar vacío';
    }

    let mensaje = 'El campo nombre solamente debe contener letras';

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto.charAt(i);
        if (!(caracter >= 'A' && caracter <= 'Z') && !(caracter >= 'a' && caracter <= 'z')) {
            return mensaje;
        }
    }

    return texto;
}

function validarEdad(edad) {

    if (isNaN(edad)) {
        document.querySelector("#p").innerHTML = "Por favor, ingresa un número válido."
        return;
    }

    if (edad < 0 || edad > 130) {
        document.querySelector("#p").innerHTML = "La edad debe estar entre 0 y 130."
    } else {
        document.querySelector("#p").innerHTML = "La edad es válida."
    }
}
document.querySelector('#btnFinalizar').addEventListener('click', function () {
    cambiarSeccion("seccionInicio");
});

// INICIO DE SESION
document.querySelector('#btnContinuar').addEventListener('click', inicioSesion);

function inicioSesion() {
    let usuarioCampo = document.querySelector("#txtId").value;
    let minUsuarioCampo = usuarioCampo.toLowerCase();
    document.querySelector('#txtId').value = "";
    document.querySelector('#txtId').focus();

    let passCampo = document.querySelector("#txtPass").value;
    document.querySelector('#txtId').value = "";
    document.querySelector('#txtId').focus();
    
    let usuarioLogueado = false;
    let btnSeccionInicio = document.querySelector("#btnSeccionInicio");

    for (let i = 0; i < censistas.length; i++) {
        const user = censistas[i].usuario;
        const pass = censistas[i].contrasenia;

        if (minUsuarioCampo == user && passCampo === pass) {
            usuarioLogueado = true;
            break;
        }
    }

    if (usuarioLogueado === true) {
        cambiarSeccion("seccionOpcionesCensista");
        btnSeccionInicio.style.display = "block";
    } else {
        document.querySelector('#pArrafo').innerHTML = "El usuario y la contraseña no coinciden";
    }
}
//Seccion inicio sesion
document.querySelector('#btnSiguiente').addEventListener('click', cambiarInterfaz);

function cambiarInterfaz() {
    let combo = document.querySelector("#slcOption").value;

    switch (combo) {

        case "xx":

            document.querySelector("#parrafoCombo").innerHTML = "Seleccione una opcion valida";

            break;


            break;
        case "val": cambiarSeccion("seccionTblPersonasValidadas");

            break;

        case "rea":
              cambiarSeccion("seccionReasignarPersona");
            break;

        case "datEst":
            actualizarDatos();

            cambiarSeccion("seccionEstadisticasCensistas"); ///3

            break;

    }

}

document.querySelector('#btnVerEstadisticas').addEventListener('click', actualizarDatos);

function actualizarDatos() {
    //3
    document.querySelector('#tblEstadisticasCenistas').innerHTML = ""
    // Calcular el número total de personas censadas
    let totalCensados = personasCensadas.length;

    // Variables para almacenar la información estadística
    let contadorValidados = 0;
    let contadorPendientes = 0;
    let departamentoSeleccionado = 'ejemploDepartamento';
    let totalDepartamento = 0;
    let contadorMenores = 0;
    let contadorMayores = 0;

    //let deptoCampo = document.querySelector("#slcDeptoEstadisticasCensista").value;
    let deptoCampo = document.querySelector("#slcDeptoEstadisticasCensista").value;
    // Iterar sobre el array personasCensadas
    for (let i = 0; i < personasCensadas.length; i++) {
        let persona = personasCensadas[i];

        // Verificar si el censo está validado
        if (persona.validacion === true) {
            contadorValidados++;
        } else {
            contadorPendientes++;
        }

        // Verificar si la persona pertenece al departamento seleccionado



        if (!persona.yaContado) {
            for (let indiceDepartamento = 0; indiceDepartamento < arrayDepartamentosCantidadPersonasCensadas.length; indiceDepartamento++) {
                if (persona.depto == arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].departamento) {
                    arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadPersonas++;
                    if (persona.ocupacion == "est") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadEstudiantes++;
                    }
                    if (persona.ocupacion == "dep" || persona.ocupacion == "ind") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].depenINDE++;
                    }
                    if (persona.ocupacion == "noTr") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].noTrabajan++;
                    }
                    if (persona.edad < 18) {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadMenores++;
                    }
                    if (persona.edad >= 18) {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadMayores++;
                    }
                }
                persona.yaContado = true;
            }
        }

    }

    document.querySelector("#totalCensados").innerHTML = `La cantidad de personas censadas ${totalCensados}`;

    document.querySelector('#tblEstadisticasCenistas').innerHTML = "";
    for (let i = 0; i < arrayDepartamentosCantidadPersonasCensadas.length; i++) {
        document.querySelector('#tblEstadisticasCenistas').innerHTML +=
            `<tr>
                <td>${arrayDepartamentosCantidadPersonasCensadas[i].departamento}</td>
                <td>${arrayDepartamentosCantidadPersonasCensadas[i].cantidadPersonas}</td>
        </tr>`;
    }

    document.querySelector("#pendientesValidarDatos").innerHTML = `La cantidad de personas pendientes de validar datos ${contadorPendientes}`;
    document.querySelector('#tblMenoresMayoresDepto').innerHTML = "";
    for (let i = 0; i < arrayDepartamentosCantidadPersonasCensadas.length; i++) {
        if (arrayDepartamentosCantidadPersonasCensadas[i].departamento == deptoCampo)
            document.querySelector('#tblMenoresMayoresDepto').innerHTML +=
                `<tr>
                <td>${(arrayDepartamentosCantidadPersonasCensadas[i].cantidadMenores / arrayDepartamentosCantidadPersonasCensadas[i].cantidadPersonas) * 100}</td>
                <td>${(arrayDepartamentosCantidadPersonasCensadas[i].cantidadMayores / arrayDepartamentosCantidadPersonasCensadas[i].cantidadPersonas) * 100}</td>
        </tr>`;
    }

}
//////////////////////////////////////////////////////////////////////////////////////////
document.querySelector('#btnCambioSeccion').addEventListener('click', function () {
    cambiarSeccion("seccionIngresoDatosCensista");
});

document.querySelector('#btnVolver').addEventListener('click', function () {
    cambiarSeccion("seccionOpcionesCensista");
}); document.querySelector('#btnCambioSeccion').addEventListener('click', function () {
    cambiarSeccion("seccionIngresoDatosCensista");
});

document.querySelector('#btnVolver').addEventListener('click', function () {
    cambiarSeccion("seccionOpcionesCensista");
});

///Modificar Datos

document.querySelector('#btnModificar').addEventListener('click', modificarDatos);


function modificarDatos() {
    let documentoModificarCampo = document.querySelector("#txtDocumentoModificar").value;
    document.querySelector("#txtDocumentoModificar").value = "";
    document.querySelector("#txtDocumentoModificar").focus();

    let nuevaPersona = null;

    for (let i = 0; i < personasCensadas.length; i++) {
        if (personasCensadas[i].documento === documentoModificarCampo) {
            nuevaPersona = personasCensadas[i];
            break;
        }
    }

    if (nuevaPersona) {
        let nombreModificarCampo = document.querySelector("#txtNombreModificar").value;
        document.querySelector("#txtNombreModificar").value = "";
        nuevaPersona.nombre = validarCampo(nombreModificarCampo);

        let apellidoModificarCampo = document.querySelector("#txtApellidoModificar").value;
        document.querySelector("#txtApellidoModificar").value = "";
        nuevaPersona.apellido = validarCampo(apellidoModificarCampo);

        let edadModificarCampo = Number(document.querySelector("#txtEdadModificar").value);
        document.querySelector("#txtEdadModificar").value = "";
        nuevaPersona.edad = edadModificarCampo;

        let deptoModificarCampo = document.querySelector("#slcDptoModificar").value;
        document.querySelector("#slcDptoModificar").value = "sel";
        nuevaPersona.depto = deptoModificarCampo;

        let ocupacionModificarCampo = document.querySelector("#slcOcupacionModificar").value;
        document.querySelector("#slcOcupacionModificar").value = "sel2";
        nuevaPersona.ocupacion = ocupacionModificarCampo;

        document.querySelector("#pModificacion").innerHTML = "¡Datos modificados exitosamente!";
    } else {
        document.querySelector("#pModificacion").innerHTML = "No se encontró ninguna persona pendiente de validar con ese documento";
    }

    console.log(personasCensadas);
}

// VALIDAR PERSONA

document.querySelector("#btnValidar").addEventListener('click', ValidarCenso);

function ValidarCenso() {

    let documentoValidar = document.querySelector("#txtDocumentoSinValidar").value;
    let personaValidada = null;

    for (let i = 0; i < personasCensadas.length; i++) {
        if (personasCensadas[i].documento === documentoValidar) {
            personaValidada = personasCensadas[i];
            break;
        }
    }


    if (personaValidada !== null) {
        if (personaValidada.validacion === false) {
            personaValidada.validacion = true;
            cambiarSeccion("seccionModificarDatos");
            document.querySelector("#txtNombreModificar").value = personaValidada.nombre;
            document.querySelector("#txtApellidoModificar").value = personaValidada.apellido;
            document.querySelector("#txtEdadModificar").value = personaValidada.edad;
            document.querySelector("#txtDocumentoModificar").value = personaValidada.documento;
            document.querySelector("#slcDptoModificar").value = personaValidada.depto;
            document.querySelector("#slcOcupacionModificar").value = personaValidada.ocupacion;

        } else {
            document.querySelector("#pValidacion").innerHTML = "La persona ya ha sido validada previamente.";
        }
    } else {
        document.querySelector("#pValidacion").innerHTML = "No se encontró ninguna persona con ese documento.";
    }

}

document.querySelector("#btnGuardarCenso").addEventListener('click', guardarCenso);

function guardarCenso() {

    let nombreCampoCensista = document.querySelector('#txtNombreCensista').value;
    document.querySelector('#txtNombreCensista').value = "";
    document.querySelector('#txtNombreCensista').focus();

    let apellidoCampoCensista = document.querySelector('#txtApellidoCensista').value;
    document.querySelector('#txtApellidoCensista').value = "";


    let edadCampoCensista = Number(document.querySelector('#txtEdadCensista').value);
    document.querySelector('#txtEdadCensista').value = "";


    let documentoCampoCensista = document.querySelector('#txtDocumentoCensista').value;
    document.querySelector('#txtDocumentoCensista').value = "";


    let deptoCampoCensista = document.querySelector('#slcDeptoCensista').value;
    document.querySelector('#slcDeptoCensista').value = "Sel";


    let ocupacionCampoCensista = document.querySelector('#slcOcupacionCensista').value;
    document.querySelector('#slcOcupacionCensista').value = "Sel";
    let ValidacionCensista = true;

    let nombreCorrectoCensita = validarCampo(nombreCampoCensista);
    let apellidoCorrectoCensista = validarCampo(apellidoCampoCensista);
    let documentoCorrectoCensista = verificarCI(documentoCampoCensista);


    let asignacionCensista = "";


    let nuevaPersonaCensista = new persona(nombreCorrectoCensita, apellidoCorrectoCensista, edadCampoCensista, documentoCorrectoCensista, deptoCampoCensista, ocupacionCampoCensista, ValidacionCensista);

    if (nombreCampoCensista === "" || apellidoCampoCensista === "") {
        document.querySelector("#pMensajeCensista").innerHTML = "Debe completar los campos nombre y apellido";
    } else if (edadCampoCensista < 0 || edadCampoCensista > 130) {
        document.querySelector("#pMensajeCensista").innerHTML = "La edad debe estar entre 0 y 130";
    }
    else if (isNaN(edadCampoCensista)) {
        document.querySelector("#pMensajeCensista").innerHTML = "La edad debe ser numerica.";

    }
    else if (documentoCampoCensista === "") {
        document.querySelector("#pMensajeCensista").innerHTML = "El campo documento no puede estar vacio";
    }
    else if (deptoCampoCensista === "sel" || ocupacionCampoCensista === "sel2") {
        document.querySelector("#pMensajeCensista").innerHTML = "Debe seleccionar una opción";
    } else {
        let aparecio = false;
        for (let i = 0; i < personasCensadas.length; i++) {
            if (personasCensadas[i].documento === documentoCorrectoCensista) {
                aparecio = true;
                break;
            }
        }
        if (aparecio === true) {
            document.querySelector("#pMensajeCensista").innerHTML = `El documento ${documentoCorrectoCensista} ya se encuentra ingresado en la base de datos`;

        } else if (documentoCorrectoCensista === null) {

            document.querySelector("#pMensajeCensista").innerHTML = `Ingrese un documento valido para continuar`;

        } else {
            personasCensadas.push(nuevaPersonaCensista);
            document.querySelector("#pMensajeCensista").innerHTML = "Datos guardados con exito"

        }
    }
    console.log(personasCensadas);
}
//OLVIDO DE CONTRASEÑA
document.querySelector('#btnOlvidoContrasenia').addEventListener('click', function () {
    cambiarSeccion("seccionOlvidoContrasenia");
});

//TABLA ESTADISTICAS

document.querySelector("#btnSeccionEstadisticasGeneral").addEventListener('click', mostrarEstadisticas);


function mostrarEstadisticas() {
    document.querySelector('#tblEstadisticasGeneral').innerHTML = "";

    for (let i = 0; i < personasCensadas.length; i++) {
        if (!personasCensadas[i].yaContado) {
            for (let indiceDepartamento = 0; indiceDepartamento < arrayDepartamentosCantidadPersonasCensadas.length; indiceDepartamento++) {
                if (personasCensadas[i].depto == arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].departamento) {
                    arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadPersonas++;
                    if (personasCensadas[i].ocupacion == "est") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].cantidadEstudiantes++;
                    }
                    if (personasCensadas[i].ocupacion == "dep" || personasCensadas[i].ocupacion == "ind") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].depenINDE++;
                    }
                    if (personasCensadas[i].ocupacion == "noTr") {
                        arrayDepartamentosCantidadPersonasCensadas[indiceDepartamento].noTrabajan++;
                    }
                }
                personasCensadas[i].yaContado = true;
            }
        }
    }

    for (let i = 0; i < arrayDepartamentosCantidadPersonasCensadas.length; i++) {
        document.querySelector('#tblEstadisticasGeneral').innerHTML +=
            `<tr>
                        <td>${arrayDepartamentosCantidadPersonasCensadas[i].departamento}</td>
                        <td>${arrayDepartamentosCantidadPersonasCensadas[i].cantidadEstudiantes}</td>
                        <td>${arrayDepartamentosCantidadPersonasCensadas[i].noTrabajan}</td>
                        <td>${arrayDepartamentosCantidadPersonasCensadas[i].depenINDE}</td>
                        <td>${(arrayDepartamentosCantidadPersonasCensadas[i].cantidadPersonas / personasCensadas.length) * 100}</td>
                    </tr>`;
    }

}

