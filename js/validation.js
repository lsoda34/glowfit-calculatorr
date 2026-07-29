// دالة التحقق من صحة المدخلات
function validateInputs(weight, height, age) {
    if (
        isNaN(weight) || weight <= 0 ||
        isNaN(height) || height <= 0 ||
        isNaN(age) || age <= 0
    ) {
        return false;
    }
    return true;
}