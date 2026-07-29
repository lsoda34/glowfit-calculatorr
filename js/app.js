document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calorie-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // يمنع إعادة تحميل الصفحة أو الترسيت

        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const activity = document.getElementById('activity').value;
        const goal = document.getElementById('goal').value;

        if (!validateInputs(weight, height, age) || !gender || !activity || !goal) {
            showError(MESSAGES.INVALID_INPUT || "يرجى تعبئة جميع الحقول بشكل صحيح");
            return;
        }

        // حساب BMR
        const bmr = calculateBMR(weight, height, age, gender);
        
        // حساب TDEE حسب النشاط
        let tdee = calculateTDEE(bmr, activity);

        // تعديل السعرات حسب الهدف
        if (goal === 'lose') {
            tdee -= 400; // تنشيف
        } else if (goal === 'gain') {
            tdee += 400; // تضخيم
        }

        // حساب البروتين (2 جرام لكل كجم من الوزن)
        const protein = weight * 2;

        // عرض النتائج
        showResults(tdee, protein);
    });
});