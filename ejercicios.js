const MENU = [
    "MENÚ DE EJERCICIOS",
    "1. Conversión de unidades (millas, km, metros)",
    "2. Número de 6 cifras (suma, multiplicación, resta)",
    "3. Aumentar un segundo a una hora",
    "4. Ecuación cuadrática",
    "5. Temperaturas (menor, igual, mayor que 0)",
    "6. Sistema de radares (4 dígitos)",
    "7. Venta de huevos",
    "8. Serie X^2/2 + X^4/4 + X^6/6...",
    "9. Clasificar 400 personas por deporte",
    "10. Validar contraseña (3 intentos)",
    "11. Números pares hasta impar",
    "12. Día de la semana (array)",
    "13. Sumar números de un array fijo",
    "14. Leer números hasta 0 o texto (pares/impares)",
    "15. SALIR",
    "",
    "Seleccione una opción:"
].join("\n");

const ejercicios = {
    1: conversionUnidades,
    2: numeroSeisCifras,
    3: sumarUnSegundo,
    4: ecuacionCuadratica,
    5: contarTemperaturas,
    6: sistemaRadares,
    7: ventaHuevos,
    8: calcularSerie,
    9: clasificarDeportes,
    10: validarContrasena,
    11: contarParesHastaImpar,
    12: consultarDiaSemana,
    13: sumarArrayFijo,
    14: leerNumerosHastaCorte
};

iniciarPrograma();

function iniciarPrograma() {
    let opcion;

    do {
        opcion = pedirEntero(MENU);

        if (opcion === 15) {
            alert("Saliendo del programa...");
        } else if (ejercicios[opcion]) {
            ejercicios[opcion]();
        } else {
            alert("Opción no válida");
        }
    } while (opcion !== 15);
}

function pedirEntero(mensaje) {
    return parseInt(prompt(mensaje));
}

function pedirDecimal(mensaje) {
    return parseFloat(prompt(mensaje));
}

function conversionUnidades() {
    const unidad = pedirEntero("Digite 1 para millas - 2 para kilometros - 3 para metros");
    const cantidad = pedirDecimal("Digite la distancia");

    const conversiones = {
        1: () => {
            const km = cantidad * 1.6093;
            const mt = cantidad * 1609.34;
            alert(cantidad + " Millas, equivale a " + km + " Kilometros, y a " + mt + " metros");
        },
        2: () => {
            const mi = cantidad * 0.621371;
            const mt = cantidad * 1000;
            alert(cantidad + " kilometros, equivalen a " + mi + " millas, y a " + mt + " metros");
        },
        3: () => {
            const km = cantidad / 1000;
            const mi = cantidad * 0.000621371;
            alert(cantidad + " metros, equivalen a " + km + " kilometros, y a " + mi + " millas");
        }
    };

    if (conversiones[unidad]) {
        conversiones[unidad]();
    } else {
        alert("Valor INCORRECTO");
    }
}

function numeroSeisCifras() {
    let numero = pedirEntero("Digite un número de 6 cifras:");
    const digitos = [];

    for (let i = 0; i < 6; i++) {
        digitos.unshift(numero % 10);
        numero = Math.trunc(numero / 10);
    }

    const [d1, d2, d3, d4, d5, d6] = digitos;

    alert(
        "La suma (d3+d4) es: " + (d3 + d4) +
        "\nLa multiplicación (d1*d6) es: " + (d1 * d6) +
        "\nLa resta (d2-d5) es: " + (d2 - d5)
    );
}

function sumarUnSegundo() {
    let hora = pedirEntero("Ingrese horas: ");
    let minuto = pedirEntero("Ingrese minutos: ");
    let segundo = pedirEntero("Ingrese segundos: ");

    segundo++;

    if (segundo === 60) {
        segundo = 0;
        minuto++;
    }

    if (minuto === 60) {
        minuto = 0;
        hora++;
    }

    if (hora === 24) {
        hora = 0;
    }

    alert("Nueva hora: " + hora + ":" + minuto + ":" + segundo);
}

function ecuacionCuadratica() {
    const a = pedirDecimal("Ingrese valor de a:");
    const b = pedirDecimal("Ingrese valor de b:");
    const c = pedirDecimal("Ingrese valor de c:");
    const discriminante = (b * b) - (4 * a * c);

    if (discriminante > 0) {
        const x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        alert("Hay DOS soluciones reales\nx1 = " + x1 + "\nx2 = " + x2);
        return;
    }

    if (discriminante === 0) {
        const x = (-b) / (2 * a);
        alert("Hay UNA solución real\nx = " + x);
        return;
    }

    const parteReal = (-b / (2 * a));
    const parteImaginaria = Math.sqrt(-discriminante) / (2 * a);
    alert(
        "Hay DOS soluciones imaginarias\nx1 = " + parteReal + " + " + parteImaginaria +
        "i\nx2 = " + parteReal + " - " + parteImaginaria + "i"
    );
}

function contarTemperaturas() {
    const conteo = {
        menores: 0,
        ceros: 0,
        mayores: 0
    };

    while (true) {
        const temp = pedirEntero("Ingrese temperatura (99 o -99 para terminar):");

        if (temp === 99 || temp === -99) break;
        if (temp < 0) conteo.menores++;
        if (temp === 0) conteo.ceros++;
        if (temp > 0) conteo.mayores++;
    }

    alert(
        "Menores que 0: " + conteo.menores +
        "\nIguales a 0: " + conteo.ceros +
        "\nMayores que 0: " + conteo.mayores
    );
}

function sistemaRadares() {
    const primerDigito = pedirEntero("Escribe el primer digito:");

    if (primerDigito % 2 !== 0) {
        alert("No hay aeronaves en el aire. Operación cancelada.");
        return;
    }

    alert("Hay una aeronave en el aire.");

    const tipos = {
        1: "Avion Militar",
        2: "Avion civil de carga",
        3: "Avion civil de pasajeros",
        4: "Aeronave sin permiso",
        5: "Aeronave de supertransporte",
        6: "Aeronave enemiga",
        7: "Avion Mixto",
        8: "Helicoptero",
        9: "Globo Aerostatico",
        0: "Dirigible"
    };

    const segundoDigito = pedirEntero("Escribe el segundo digito:");

    if (!Object.prototype.hasOwnProperty.call(tipos, segundoDigito)) {
        alert("Aeronave no registrada");
        return;
    }

    alert(tipos[segundoDigito]);

    let kilometros = -1;
    while (kilometros < 0) {
        kilometros = pedirEntero("Escribe el tercer digito");
    }

    alert("La distancia es: " + kilometros + " kilometros");

    const cuartoDigito = pedirEntero("Escribe el cuarto digito");
    const direccion = obtenerDireccion(cuartoDigito);

    if (direccion) {
        alert("La direccion es: " + direccion);
    } else {
        alert("Direccion no valida");
    }
}

function obtenerDireccion(digito) {
    if (digito === 0 || digito === 1) return "Norte";
    if (digito === 2 || digito === 3) return "Sur";
    if (digito === 4 || digito === 5) return "Oriente";
    if (digito === 6 || digito === 7) return "Occidente";
    if (digito === 8 || digito === 9) return "Desconocida";
    return "";
}

function ventaHuevos() {
    const tipo = prompt("Tipo (A, AA, AAA):");
    const cant = pedirEntero("Cantidad:");
    const frecuente = prompt("Cliente frecuente? (si/no):");
    const dia = prompt("Dia (lunes a domingo):");

    const precios = {
        A: 600,
        AA: 700,
        AAA: 750
    };

    let total = cant * (precios[tipo] || 0);
    total = aplicarDescuentoCantidad(total, cant);

    if (frecuente === "si") total *= 0.975;

    if (["lunes", "martes", "miercoles", "jueves", "viernes"].includes(dia)) {
        total *= 1.05;
    }

    if (dia === "sabado") {
        total *= 0.95;
    }

    alert("Total a pagar: $" + total);
}

function aplicarDescuentoCantidad(total, cantidad) {
    if (cantidad >= 30 && cantidad <= 45) return total * 0.9;
    if (cantidad >= 46 && cantidad <= 70) return total * 0.85;
    if (cantidad >= 71 && cantidad <= 100) return total * 0.8;
    if (cantidad > 100) return total * 0.75;
    return total;
}

function calcularSerie() {
    const x = pedirEntero("Ingrese el valor de X:");
    const n = pedirEntero("Ingrese el valor de N (cantidad de terminos):");
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        suma += elevarManual(x, 2 * i) / (2 * i);
    }

    alert("La suma es: " + suma);
}

function elevarManual(base, exponente) {
    let potencia = 1;

    for (let i = 1; i <= exponente; i++) {
        potencia *= base;
    }

    return potencia;
}

function clasificarDeportes() {
    const resultados = {
        Ajedrez: 0,
        Atletismo: 0,
        Futbol: 0,
        Gimnasia: 0,
        Natacion: 0
    };

    for (let persona = 1; persona <= 400; persona++) {
        const deporte = prompt(
            "Persona " + persona + " - Ingrese deporte (Ajedrez, Atletismo, Futbol, Gimnasia, Natacion):"
        );

        if (Object.prototype.hasOwnProperty.call(resultados, deporte)) {
            resultados[deporte]++;
        }
    }

    alert(
        "Resultados:\nAjedrez: " + resultados.Ajedrez +
        "\nAtletismo: " + resultados.Atletismo +
        "\nFutbol: " + resultados.Futbol +
        "\nGimnasia: " + resultados.Gimnasia +
        "\nNatacion: " + resultados.Natacion
    );
}

function validarContrasena() {
    const clave = "Cesde123";
    let acceso = false;

    for (let intentos = 0; intentos < 3; intentos++) {
        const pass = prompt("Ingrese la contraseña:");

        if (pass === clave) {
            alert("Acceso concedido");
            acceso = true;
            break;
        }
    }

    if (!acceso) {
        alert("Alerta, intruso");
    }
}

function contarParesHastaImpar() {
    let contadorPares = 0;

    while (true) {
        const numero = pedirEntero("Ingrese un número (impar para terminar):");

        if (numero % 2 !== 0) break;
        contadorPares++;
    }

    alert("Cantidad de números pares ingresados: " + contadorPares);
}

function consultarDiaSemana() {
    const dias = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];
    const numero = pedirEntero("Ingrese un número entre 1 y 7:");

    if (numero >= 1 && numero <= 7) {
        alert("El día es: " + dias[numero - 1]);
    } else {
        alert("Número no válido. Debe ser entre 1 y 7.");
    }
}

function sumarArrayFijo() {
    const numeros = [5, 10, 15, 20, 25, 30];
    const suma = numeros.reduce((total, numero) => total + numero, 0);

    alert("La suma de los números del array [" + numeros + "] es: " + suma);
}

function leerNumerosHastaCorte() {
    const numeros = [];

    while (true) {
        const entrada = prompt("Ingrese un número (0 o texto para terminar):");

        if (entrada == 0) break;

        const numero = parseInt(entrada);
        if (isNaN(numero)) break;

        numeros.push(numero);
    }

    alert("Array completo: " + numeros);

    const conteo = numeros.reduce((resultado, numero) => {
        if (numero % 2 === 0) {
            resultado.pares++;
        } else {
            resultado.impares++;
        }

        return resultado;
    }, { pares: 0, impares: 0 });

    alert("Cantidad de números pares: " + conteo.pares + "\nCantidad de números impares: " + conteo.impares);
}
