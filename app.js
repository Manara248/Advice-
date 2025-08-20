// هذا الكود ينتظر حتى تكون كل عناصر الـ HTML جاهزة
document.addEventListener("DOMContentLoaded", () => {
    
    // أولاً، نلقى الأزرار والنصوص بصفحة الـ HTML
    const adviceText = document.getElementById("advice-text");
    const getAdviceBtn = document.getElementById("get-advice-btn");

    // هذا هو رابط الـ API اللي يجيب النصائح
    const API_URL = "https://api.adviceslip.com/advice";

    // هاي الدالة تجيب النصيحة من الإنترنت
    const fetchAdvice = async () => {
        try {
            // نستخدم fetch حتى نطلب البيانات من الرابط
            const response = await fetch(API_URL);
            const data = await response.json();
            
            // نطبع النصيحة في الـ Console
            console.log("New advice:", data.slip.advice);

            // نضع النصيحة بداخل عنصر الـ p في الصفحة
            adviceText.textContent = data.slip.advice;
        } catch (error) {
            // إذا صار خطأ، نطبع رسالة خطأ
            console.error("Could not fetch advice:", error);
            adviceText.textContent = "Error: Could not get advice.";
        }
    };

    // نربط الزر بالدالة حتى تشتغل الدالة لما نضغط عليه
    getAdviceBtn.addEventListener("click", fetchAdvice);

    // نطلب نصيحة أول ما تنفتح الصفحة
    fetchAdvice();
});
