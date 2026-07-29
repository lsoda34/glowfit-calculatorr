function showError(message) {
    const errorBox = document.getElementById('error-box');
    const resultBox = document.getElementById('result-box');
    
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
}

function showResults(tdee, protein) {
    const errorBox = document.getElementById('error-box');
    const resultBox = document.getElementById('result-box');
    const tdeeVal = document.getElementById('tdee-val');
    const proteinVal = document.getElementById('protein-val');

    errorBox.classList.add('hidden');
    
    tdeeVal.textContent = Math.round(tdee).toLocaleString();
    proteinVal.textContent = Math.round(protein).toLocaleString();
    
    resultBox.classList.remove('hidden');
}