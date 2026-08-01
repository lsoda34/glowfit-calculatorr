document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calorie-form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // يمنع إعادة تحميل الصفحة

        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const activity = document.getElementById('activity').value;
        const goal = document.getElementById('goal').value;

        // التحقق من صحة الإدخالات
        if (typeof validateInputs === 'function' && !validateInputs(weight, height, age)) {
            if (typeof showError === 'function') {
                showError(typeof MESSAGES !== 'undefined' ? MESSAGES.INVALID_INPUT : "يرجى تعبئة جميع الحقول بشكل صحيح");
            }
            return;
        }

        if (!weight || !height || !age || !gender || !activity || !goal) {
            if (typeof showError === 'function') {
                showError("يرجى تعبئة جميع الحقول بشكل صحيح");
            }
            return;
        }

        // حساب جميع النتائج
        const results = calculateAllResults(weight, height, age, gender, activity, goal);

        // إخفاء صندوق الأخطاء إن وجد
        const errorBox = document.getElementById('error-box');
        if (errorBox) errorBox.classList.add('hidden');

        // عرض النتائج في الواجهة
        if (typeof showResults === 'function') {
            showResults(results.calories, results.protein);
        } else {
            const tdeeElem = document.getElementById('tdee-val');
            const proteinElem = document.getElementById('protein-val');
            const resultBox = document.getElementById('result-box');

            if (tdeeElem) tdeeElem.textContent = results.calories;
            if (proteinElem) proteinElem.textContent = results.protein;
            if (resultBox) resultBox.classList.remove('hidden');
        }
    });
});
