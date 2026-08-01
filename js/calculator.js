/**
 * 1. حساب معدل الأيض الأساسي (BMR) - معادلة Mifflin-St Jeor
 */
function calculateBMR(weight, height, age, gender) {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) return 0;

    if (gender === 'male' || gender === 'ذكر') {
        return (10 * w) + (6.25 * h) - (5 * a) + 5;
    } else {
        return (10 * w) + (6.25 * h) - (5 * a) - 161;
    }
}

/**
 * 2 & 3. حساب السعرات اليومية (TDEE) مع تعديل الهدف (طريقة وزارة الصحة)
 */
function calculateTDEE(bmr, activityLevel, goal) {
    const factors = (typeof ACTIVITY_FACTORS !== 'undefined') ? ACTIVITY_FACTORS : {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725
    };

    const activityFactor = factors[activityLevel] || 1.2;
    const tdee = bmr * activityFactor;
    
    let finalCalories = tdee;

    if (goal === 'lose') {
        finalCalories = tdee - 500; // عجز آمن لإنقاص الوزن
    } else if (goal === 'gain') {
        finalCalories = tdee + 500; // زيادة آمنة لزيادة الوزن
    }

    return Math.round(finalCalories);
}

/**
 * 4. حساب احتياج البروتين الذكي المعدل
 * - يعتمد على الوزن المستهدف (Ideal Body Weight) عند وجود زيادة في الوزن لمنع المبالغة.
 * - يضمن حداً أدنى آمن لحماية العضلات (1.6 جم/كجم) حتى لو كان خيار النشاط "قليل الحركة".
 */
function calculateSmartProtein(weight, height, activityLevel, goal) {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h)) return 0;

    // 1. حساب الوزن المستهدف التقديري بناءً على الطول (BMI ~ 22.5)
    const heightInMeters = h / 100;
    const targetWeight = 22.5 * (heightInMeters * heightInMeters);

    // استخدام الوزن المستهدف إذا كان الوزن الحالي أعلى بـ 20% من الوزن المثالي
    const weightToUse = (w > targetWeight * 1.2) ? targetWeight : w;

    // 2. تحديد معامل البروتين بناءً على الهدف والنشاط
    let proteinFactor = 1.6; // الافتراضي للمحافظة

    if (goal === 'lose') {
        // حماية العضلات أثناء العجز (1.6 لقليل الحركة / 1.9 للمنشطين والتمارين)
        proteinFactor = (activityLevel === 'sedentary') ? 1.6 : 1.9;
    } else if (goal === 'gain') {
        proteinFactor = 2.0; // للتضخيم
    }

    return Math.round(weightToUse * proteinFactor);
}

/**
 * دالة تجميعية رئيسية لتسليم النتائج لملف app.js
 */
function calculateAllResults(weight, height, age, gender, activityLevel, goal) {
    const bmr = calculateBMR(weight, height, age, gender);
    const calories = calculateTDEE(bmr, activityLevel, goal);
    const protein = calculateSmartProtein(weight, height, activityLevel, goal);

    return {
        bmr: Math.round(bmr),
        calories: calories,
        protein: protein
    };
}
