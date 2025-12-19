/**
 * Additionne deux nombres.
 * @param {number} a
 * @param {number} b
 */
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;

 * Fonctions de calcul (Principes SOLID : Responsabilité unique)
 */
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

/**
 * Gestionnaire d'événement pour le calcul
 * Sécurité : Validation systématique des entrées et échappement des sorties
 */
document.getElementById('calculate').addEventListener('click', () => {
    // Récupération des valeurs et conversion (Sanitization)
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;
    const resultDisplay = document.getElementById('result');

    // Validation des entrées numériques (Security: Input Validation)
    if (isNaN(n1) || isNaN(n2)) {
        resultDisplay.textContent = "Erreur : Veuillez entrer des nombres valides.";
        return;
    }

    let result;
    switch (op) {
        case 'add':
            result = add(n1, n2);
            break;
        case 'subtract':
            result = subtract(n1, n2);
            break;
        case 'multiply':
            result = multiply(n1, n2);
            break;
        default:
            result = "Opération non supportée";
    }

    // Utilisation de textContent pour prévenir les injections XSS (Security: Output Escaping)
    resultDisplay.textContent = `Résultat : ${result}`;
});
