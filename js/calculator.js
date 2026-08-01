/**
 * 1. حساب معدل الأيض الأساسي (BMR) - معادلة Mifflin-St Jeor
 */
function calculateBMR(weight, height, age, gender) {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) return 0;

    // دعم مختلف صيغ الإدخال للجنس
    const g = String(gender).toLowerCase();
    if (g === 'male' || g === 'ذكر') {
        return (10 * w) + (6.25 * h) - (5 * a) + 5;
    } else {
        return (10 * w) + (6.25 * h) - (5 * a) - 161;
    }
}

/**
 * 2 & 3. حساب السعرات اليومية (TDEE)
 * - للرجال: خصم 500 سعرة للتنشيف (يعطي ~1600 سعرة للحيود العالية).
 * - للنساء: خصم 300 سعرة متوازن ومخصص للأجسام الصغيرة.
 */
function calculateTDEE(bmr, activityLevel, goal, gender) {
    const g = String(gender).toLowerCase();
    const isFemale = (g === 'female' || g === 'أنثى');

    // معاملات النشاط
    const activityFactors = {
        sedentary: 1.2,    // قليل الحركة
        light: 1.35,       // نشاط خفيف
        moderate: 1.45,    // نشاط متوسط
        active: 1.55       // نشاط عالي
    };

    const factor = activityFactors[activityLevel] || 1.2;
    const maintenanceCalories = bmr * factor;

    let finalCalories = maintenanceCalories;

    if (goal === 'lose') {
        // خصم 500 للرجال لتنشيف أقوى، و 300 للنساء لعدم الهبوط الحاد
        const deficit = isFemale ? 300 : 500;
        finalCalories = maintenanceCalories - deficit;
    } else if (goal === 'gain') {
        const surplus = isFemale ? 300 : 400;
        finalCalories = maintenanceCalories + surplus;
    }

    // حد أدنى آمن للأمان الصحي
    const minCalories = isFemale ? 1200 : 1500;

    if (goal === 'lose' && finalCalories < minCalories) {
        finalCalories = minCalories;
    }

    return Math.round(finalCalories);
}

/**
 * 4. حساب احتياج البروتين الذكي
 */
function calculateSmartProtein(weight, height, activityLevel, goal) {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h)) return 0;

    // حساب الوزن المستهدف التقديري بناءً على الطول (Ideal Weight)
    const heightInMeters = h / 100;
    const targetWeight = 22.5 * (heightInMeters * heightInMeters);

    // استخدام الوزن المستهدف إذا كان الوزن الحالي أعلى بـ 20%
    const weightToUse = (w > targetWeight * 1.2) ? targetWeight : w;

    let proteinFactor = 1.6;

    if (goal === 'lose') {
        proteinFactor = (activityLevel === 'sedentary') ? 1.6 : 1.9;
    } else if (goal === 'gain') {
        proteinFactor = 2.0;
    }

    return Math.round(weightToUse * proteinFactor);
}

/**
 * دالة تجميعية رئيسية
 */
function calculateAllResults(weight, height, age, gender, activityLevel, goal) {
    const bmr = calculateBMR(weight, height, age, gender);
    const calories = calculateTDEE(bmr, activityLevel, goal, gender);
    const protein = calculateSmartProtein(weight, height, activityLevel, goal);

    return {
        bmr: Math.round(bmr),
        calories: calories,
        protein: protein
    };
}
