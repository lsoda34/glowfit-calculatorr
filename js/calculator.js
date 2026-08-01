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
 * 2 & 3. حساب السعرات اليومية (TDEE) بمعاملات نشاط متدرجة وعجز متوازن
 */
function calculateTDEE(bmr, activityLevel, goal, gender) {
    // معاملات نشاط خفيفة ومتدرجة لمنع القفزات الكبيرة (~150-200 سعرة بين المستويات)
    const activityFactors = {
        sedentary: 1.2,    // خامل / قليل الحركة
        light: 1.35,       // نشاط خفيف (1-3 أيام)
        moderate: 1.45,    // نشاط متوسط (3-5 أيام)
        active: 1.55       // نشاط عالي (6-7 أيام)
    };

    const factor = activityFactors[activityLevel] || 1.2;
    const maintenanceCalories = bmr * factor; // سعرات المحافظة

    let finalCalories = maintenanceCalories;

    if (goal === 'lose') {
        // خصم معتدل (300 إلى 350 سعرة) للتنشيف الآمن
        const deficit = (gender === 'female' || gender === 'أنثى') ? 300 : 400;
        finalCalories = maintenanceCalories - deficit;
    } else if (goal === 'gain') {
        // زيادة معتدلة (300 إلى 400 سعرة) للتضخيم
        const surplus = (gender === 'female' || gender === 'أنثى') ? 300 : 400;
        finalCalories = maintenanceCalories + surplus;
    }

    // حد أدنى آمن للأمان الصحي
    const minCalories = (gender === 'female' || gender === 'أنثى') ? 1200 : 1500;

    if (goal === 'lose' && finalCalories < minCalories) {
        finalCalories = minCalories;
    }

    return Math.round(finalCalories);
}

/**
 * 4. حساب احتیاج البروتين الذكي
 */
function calculateSmartProtein(weight, height, activityLevel, goal) {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h)) return 0;

    // حساب الوزن المستهدف التقديري بناءً على الطول
    const heightInMeters = h / 100;
    const targetWeight = 22.5 * (heightInMeters * heightInMeters);

    // إذا كان الوزن أعلى بـ 20% من المثالي نستخدم المستهدف، وإلا نعتمد الوزن الحالي
    const weightToUse = (w > targetWeight * 1.2) ? targetWeight : w;

    let proteinFactor = 1.6; // للمحافظة

    if (goal === 'lose') {
        // 1.8 إلى 1.9 جم/كجم للتنشيف وحماية العضلات
        proteinFactor = (activityLevel === 'sedentary') ? 1.5 : 1.9;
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
