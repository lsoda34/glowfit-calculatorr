// حساب معدل الأيض الأساسي (BMR)
function calculateBMR(weight, height, age, gender) {
    if (gender === 'male') {
        return (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        return (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
}

// حساب إجمالي السعرات الحرارية اليومية (TDEE)
function calculateTDEE(bmr, activityLevel) {
    const factor = ACTIVITY_FACTORS[activityLevel] || 1.2;
    return bmr * factor;
}