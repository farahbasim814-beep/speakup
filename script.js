// قائمة الـ 50 موضوعاً عشوائياً
const topics = [
    "أغراض المطبخ واستخداماتها", "أول سفرة سافرتها خارج مدينتك", "هوايتك المفضلة وليش تحبها",
    "لو ربحت مليون دولار شنو أول شي تسويه؟", "أهمية الذكاء الاصطناعي في حياتنا", "تأثير مواقع التواصل الاجتماعي",
    "أفضل كتاب قريته أو فيلم شفته", "روتينك الصباحي المثالي", "أهمية شرب الماي والصحة",
    "موقف مضحك صار وياك بالمدرسة أو الجامعة", "طبختك المفضلة وطريقة تحضيرها", "كيف تختار أصدقائك؟",
    "أهمية تنظيم الوقت والالتزام بالمواعيد", "بلد تتمنى تسافر له وليش؟", "تأثير الرياضة على الصحة النفسية",
    "سيارتك المفضلة ومميزاتها", "أهمية العائلة في حياتنا", "كيف تقضي وقت فراغك؟",
    "نصيحة تقدمها لشخص أصغر منك بسن", "رأيك في التعليم الإلكتروني", "مهارة تتمنى تتعلمها بالمستقبل",
    "فصلك المفضل بالسنة (شتاء، صيف...) وليش؟", "أهمية الحفاظ على البيئة", "كيف تتعامل مع التوتر والقلق؟",
    "شخصية تاريخية أو مشهورة تعجبك", "تجربتك مع التسوق الإلكتروني", "أهمية اللغات الأجنبية",
    "ما هي مواصفات بيتك المثالي؟", "أجمل ذكريات الطفولة", "كيف تخطط ليومك؟",
    "رأيك في تربية الحيوانات الأليفة", "تأثير التكنولوجيا على العلاقات الأسرية", "مهنتك المستقبلية وطموحك",
    "أهمية الابتسامة والطاقة الإيجابية", "كيف تحفز نفسك للدراسة أو العمل؟", "مكانك المفضّل للاسترخاء",
    "العادات الصحية اللي تحاول تلتزم بيها", "شيء سويته وفخور بيه جداً", "كيف تختار ملابسك والبراندات المفضلة؟",
    "أهمية القراءة وتطوير الذات", "تأثير النوم المبكر على التركيز", "لعبة فيديو أو لعبة لوحية تحبها",
    "لو كنت تقدر تعيش بعصر تاريخي قديم يا عصر تختار؟", "كيف توفر فلوس وتدخر؟", "أهمية الصبر ومواجهة الصعوبات",
    "تحدي واجهته بحياتك وكيف تخطيته", "رأيك في السفر وحيداً", "أهمية بر الوالدين",
    "كيف تحافظ على بشرتك وصحتك؟", "شنو رأيك بـ فكرة هذا الموقع وهل تفيد الناس؟"
];

const gridContainer = document.getElementById('grid-container');
const challengeBox = document.getElementById('challenge-box');
const topicTitle = document.getElementById('topic-title');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');

let timerInterval;
let timeLeft = 60;

// توليد الأرقام من 1 إلى 50 تلقائياً في الواجهة
for (let i = 1; i <= 50; i++) {
    const button = document.createElement('button');
    button.innerText = i;
    button.addEventListener('click', () => startChallenge(i));
    gridContainer.appendChild(button);
}

// دالة بدء التحدي واختيار الموضوع
function startChallenge(number) {
    gridContainer.style.display = 'none';
    challengeBox.classList.remove('hidden');
    
    const topicIndex = (number - 1) % topics.length;
   topicTitle.innerText = "الموضوع رقم " + number + ": " + topics[topicIndex];
    
    clearInterval(timerInterval);
    timeLeft = 60;
    timerDisplay.innerText = "01:00";
    startBtn.style.display = 'inline-block';
}

// تشغيل العداد التنازلي
startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    
    timerInterval = setInterval(() => {
        timeLeft--;
        let seconds = timeLeft < 10 ? '0' + timeLeft : timeLeft;
        timerDisplay.innerText = "00:" + seconds;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.innerText = "انتهى الوقت! 🎉";
            alert("عاش السبع! كملت الدقيقة بنجاح 👏");
        }
    }, 1000);
});

// زر الرجوع لقائمة الأرقام
backBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    challengeBox.classList.add('hidden');
    gridContainer.style.display = 'grid';
});