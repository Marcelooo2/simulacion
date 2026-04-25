// 1. Seleccionamos los elementos del HTML
const inputTotal = document.getElementById('total');
const inputPropina = document.getElementById('propina');
const inputPersonas = document.getElementById('personas');
const btnCalcular = document.getElementById('btn-calcular');
const txtResultado = document.getElementById('resultado-total');

// 2. Escuchamos el clic en el botón
btnCalcular.addEventListener('click', function() {
    
    // Obtenemos los valores de los inputs y los convertimos a números
    let total = parseFloat(inputTotal.value);
    let propina = parseFloat(inputPropina.value);
    let personas = parseInt(inputPersonas.value);

    // Validación básica: Si faltan datos importantes o personas es menor a 1
    if (isNaN(total) || isNaN(personas) || personas < 1) {
        alert("Por favor, ingresa un total y al menos 1 persona válida.");
        return; // Detiene la ejecución aquí
    }

    // Si el usuario deja la propina en blanco, asumimos 0%
    if (isNaN(propina)) {
        propina = 0;
    }

    // 3. Cálculos matemáticos
    let montoPropina = (total * propina) / 100;
    let totalConPropina = total + montoPropina;
    let totalPorPersona = totalConPropina / personas;

    // 4. Mostramos el resultado en el HTML (fijamos 2 decimales)
    txtResultado.textContent = "$" + totalPorPersona.toFixed(2);
    const btnReiniciar = document.getElementById('btn-reiniciar');
    btnReiniciar.addEventListener('click', function() {
        inputTotal.value = '';
        inputPropina.value = '';
        inputPersonas.value = '';
        txtResultado.textContent = '$0.00';
        inputTotal.focus();
    });
});