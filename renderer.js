const btnCalcular = document.getElementById('calcular');
const inputNota1 = document.getElementById('numeroA');
const inputNota2 = document.getElementById('numeroB');
const inputNota3 = document.getElementById('numeroC');
const txtResultado = document.getElementById('resultado');

btnCalcular.addEventListener('click', () => {
    const nota1 = parseFloat(inputNota1.value);
    const nota2 = parseFloat(inputNota2.value);
    const nota3 = parseFloat(inputNota3.value);

    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert('Por favor, ingresa las tres notas antes de calcular.');
        return;
    }

    if (nota1 < 0 || nota1 > 100 || nota2 < 0 || nota2 > 100 || nota3 < 0 || nota3 > 100) {
        alert('Las notas deben ser valores numéricos entre 0 y 100.');
        return;
    }

    const promedio = (nota1 + nota2 + nota3) / 3;

    let estado = '';
    if (promedio >= 65) {
        estado = 'Aprobado';
    } else {
        estado = 'Reprobado';
    }

    txtResultado.innerText = `${promedio.toFixed(2)} - ${estado}`;
});