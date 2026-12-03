'use strict';

const TOTAL_SECONDS = 15 * 60;
const RAW_MEAN = 12;
const RAW_SD = 4;

const QUESTIONS = [
    {
        cat: 'منطق واستنتاج',
        q: 'كل الطيور عندها ريش. البطريق طائر. يبقى إيه الصح؟',
        options: ['البطريق عنده ريش', 'البطريق بيطير', 'كل اللي عنده ريش طائر', 'مش ممكن نعرف حاجة عن البطريق'],
        answer: 0,
        why: 'استنتاج لازم من المعطيات: كل طائر عنده ريش، والبطريق طائر، يبقى عنده ريش. إنه يطير مش مذكور في المعطيات خالص.',
    },
    {
        cat: 'منطق واستنتاج',
        q: 'أحمد أطول من سامي، وسامي أطول من كريم. مين الأقصر في التلاتة؟',
        options: ['أحمد', 'سامي', 'كريم', 'مش ممكن نحدد'],
        answer: 2,
        why: 'الترتيب: أحمد ثم سامي ثم كريم. آخر واحد في السلسلة هو الأقصر.',
    },
    {
        cat: 'منطق واستنتاج',
        q: 'خمس ماكينات بيعملوا 5 قطع في 5 دقايق. 100 ماكينة بيعملوا 100 قطعة في كام دقيقة؟',
        options: ['100 دقيقة', '20 دقيقة', '5 دقايق', 'دقيقة واحدة'],
        answer: 2,
        why: 'كل ماكينة بتعمل قطعة واحدة في 5 دقايق. لما 100 ماكينة تشتغل في نفس الوقت، الـ100 قطعة بتخلص في نفس الـ5 دقايق.',
    },
    {
        cat: 'منطق واستنتاج',
        q: 'كوباية وطبق مع بعض بـ1.10 جنيه، والكوباية أغلى من الطبق بـ1 جنيه بالظبط. الطبق بكام؟',
        options: ['10 قروش', '5 قروش', '55 قرش', 'جنيه'],
        answer: 1,
        why: 'لو الطبق 5 قروش تبقى الكوباية 1.05 والمجموع 1.10. لو جاوبت 10 قروش يبقى الفرق بينهم 90 قرش مش جنيه.',
    },
    {
        cat: 'منطق واستنتاج',
        q: 'تلات صناديق: واحد مكتوب عليه «تفاح»، واحد «برتقان»، واحد «الاتنين». كل العلامات غلط. عايز تعرف محتوى التلاتة بسحب فاكهة واحدة من صندوق واحد. تسحب من أنهي صندوق؟',
        options: ['صندوق «تفاح»', 'صندوق «برتقان»', 'صندوق «الاتنين»', 'أي صندوق، مش بتفرق'],
        answer: 2,
        why: 'صندوق «الاتنين» مستحيل يكون فيه النوعين لأن العلامة غلط، يعني فيه نوع واحد بس. سحبة واحدة بتقولك نوعه، وباقي الصناديق بتتحدد لوحدها.',
    },
    {
        cat: 'حساب وكمّ',
        q: 'قطار بيمشي 60 كم في الساعة. عشان يقطع 90 كم هياخد كام دقيقة؟',
        options: ['60 دقيقة', '75 دقيقة', '90 دقيقة', '120 دقيقة'],
        answer: 2,
        why: '90 كم هي ساعة ونص بسرعة 60 كم/س، يعني 90 دقيقة.',
    },
    {
        cat: 'حساب وكمّ',
        q: 'ربع العدد 20 زائد نصه بيساوي كام؟',
        options: ['10', '15', '20', '25'],
        answer: 1,
        why: 'ربع 20 هو 5، ونصه 10، والمجموع 15.',
    },
    {
        cat: 'حساب وكمّ',
        q: 'في فصل 40 طالب، 60% منهم بنات. عدد الولاد كام؟',
        options: ['16', '20', '24', '26'],
        answer: 0,
        why: 'البنات 24، والباقي 16 ولد. أو على طول: 40% من 40 يساوي 16.',
    },
    {
        cat: 'حساب وكمّ',
        q: 'قميص بـ400 جنيه عليه خصم 25%. تمنه بعد الخصم كام؟',
        options: ['275 جنيه', '300 جنيه', '320 جنيه', '350 جنيه'],
        answer: 1,
        why: '25% من 400 هو 100، يعني 400 ناقص 100 يساوي 300.',
    },
    {
        cat: 'حساب وكمّ',
        q: '3 عمال بيخلصوا شغل في 12 يوم. 4 عمال بنفس السرعة هيخلصوه في كام يوم؟',
        options: ['8 أيام', '9 أيام', '10 أيام', '16 يوم'],
        answer: 1,
        why: 'الشغل كله 36 يوم شغل للفرد الواحد (3 في 12). لو بقوا 4 عمال: 36 على 4 يساوي 9 أيام.',
    },
    {
        cat: 'لغة ومعاني',
        q: 'كتاب بالنسبة للمكتبة زي لوحة بالنسبة لإيه؟',
        options: ['رسام', 'متحف', 'ألوان', 'حيطة'],
        answer: 1,
        why: 'المكتبة مكان بيتجمع فيه الكتب، والمتحف مكان بيتجمع فيه اللوحات. العلاقة هي المكان اللي بيحفظ النوع ده.',
    },
    {
        cat: 'لغة ومعاني',
        q: 'طبيب بالنسبة للمستشفى زي مدرس بالنسبة لإيه؟',
        options: ['طالب', 'كتاب', 'مدرسة', 'سبورة'],
        answer: 2,
        why: 'الطبيب بيشتغل في المستشفى، والمدرس بيشتغل في المدرسة.',
    },
    {
        cat: 'لغة ومعاني',
        q: 'إيه الكلمة اللي مش زي الباقي: قلم، كراسة، مسطرة، تفاحة',
        options: ['قلم', 'كراسة', 'مسطرة', 'تفاحة'],
        answer: 3,
        why: 'التلاتة الأولانيين أدوات مدرسية، والتفاحة فاكهة.',
    },
    {
        cat: 'لغة ومعاني',
        q: 'إيه الكلمة اللي مش زي الباقي: نحاس، حديد، زنك، خشب',
        options: ['نحاس', 'حديد', 'زنك', 'خشب'],
        answer: 3,
        why: 'التلاتة الأولانيين معادن، والخشب مادة نباتية.',
    },
    {
        cat: 'لغة ومعاني',
        q: 'كلمة «وجيز» معناها إيه؟',
        options: ['طويل', 'مختصر', 'صعب', 'قديم'],
        answer: 1,
        why: 'الوجيز هو الكلام القليل اللي بيوصّل المعنى، يعني مختصر.',
    },
    {
        cat: 'متتاليات عددية',
        q: '3، 6، 11، 18، 27، ؟',
        options: ['36', '38', '40', '44'],
        answer: 1,
        why: 'الفرق بين كل رقم واللي قبله بيزيد 2 كل مرة: 3 ثم 5 ثم 7 ثم 9 ثم 11. يعني 27 زائد 11 يساوي 38.',
    },
    {
        cat: 'متتاليات عددية',
        q: '2، 3، 5، 9، 17، ؟',
        options: ['25', '31', '33', '35'],
        answer: 2,
        why: 'كل رقم = اللي قبله مضروب في 2 ناقص 1: 2 تصبح 3، و3 تصبح 5، و17 تصبح 33.',
    },
    {
        cat: 'متتاليات عددية',
        q: '81، 27، 9، 3، ؟',
        options: ['0', '1', '2', '3'],
        answer: 1,
        why: 'كل رقم بيتقسم على 3: 81 ثم 27 ثم 9 ثم 3 ثم 1.',
    },
    {
        cat: 'حكم موقفي',
        q: 'وصلتك رسالة من رقم غريب بتقول إنها من البنك وبتطلب كود التحقق عشان توقف عملية سحب. تعمل إيه؟',
        options: [
            'أبعت الكود على طول عشان يوقفوا السحب',
            'أتصل بالبنك على الرقم اللي على ظهر الكارت وأسأل',
            'أتجاهل الرسالة وأخلص',
            'أرد على الرسالة وأطلب منهم يثبتوا هويتهم',
        ],
        answer: 1,
        why: 'مفيش بنك بيطلب كود التحقق من العميل. الصح إنك تتصل بالرقم الرسمي اللي على الكارت أو موقع البنك، مش بالرقم اللي بعت الرسالة. الرد على الرسالة نفسه بيثبت إن الرقم شغال.',
    },
    {
        cat: 'حكم موقفي',
        q: 'قبل تسليم شغل مهم بكرة، اكتشفت غلطة في جزء من الملف بعد ما بعتّه لزميلك. تعمل إيه؟',
        options: [
            'أسيبها، يمكن محدش ياخد باله',
            'أبعت تصحيح واضح على طول وأقول إن الجزء ده اتغير',
            'أستنى لبكرة وأصلح لو حد سأل',
            'أحذف الرسالة اللي بعتها',
        ],
        answer: 1,
        why: 'التصحيح المبكر أرخص من إن الغلطة توصل لصاحب القرار. السكوت أو الاستنى بيحوّل غلطة صغيرة لمشكلة ثقة.',
    },
];

const CATEGORIES = ['منطق واستنتاج', 'حساب وكمّ', 'لغة ومعاني', 'متتاليات عددية', 'حكم موقفي'];

const state = {
    phase: 'intro',
    index: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    remaining: TOTAL_SECONDS,
    elapsed: 0,
    timer: null,
    reviewOpen: false,
};

const el = (id) => document.getElementById(id);

function clock(total) {
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return minutes + ':' + String(seconds).padStart(2, '0');
}

function normalCdf(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const density = 0.3989423 * Math.exp(-z * z / 2);
    const p = density * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
}

function estimate(raw) {
    // Floor and ceiling keep the estimate inside the range a real test reports.
    const iq = Math.min(145, Math.max(70, Math.round(100 + 15 * (raw - RAW_MEAN) / RAW_SD)));
    const percentile = Math.max(1, Math.round(normalCdf((iq - 100) / 15) * 100));
    return { iq, percentile };
}

function bandFor(iq) {
    if (iq >= 120) return 'عالي';
    if (iq >= 110) return 'فوق المتوسط';
    if (iq >= 100) return 'أعلى من المتوسط شوية';
    if (iq >= 90) return 'متوسط';
    if (iq >= 80) return 'تحت المتوسط شوية';
    return 'أقل من المتوسط';
}

function noteFor(iq, score) {
    if (iq >= 120) return 'نتيجة قوية: حلّيت معظم الأسئلة بسرعة ودقة. النوع ده من الأسئلة بيقيس التفكير المنطقي والحسابي، ونتيجتك فيه فوق أغلب الناس.';
    if (iq >= 110) return 'مستوى قوي. شوف المراجعة تحت: غالباً سؤال أو اتنين من نوع معين هما اللي وقعوك.';
    if (iq >= 100) return 'فوق المتوسط. الفرق بينك وبين الدرجة العالية سؤالين تلاتة، والمراجعة تحت بتوضح نوعهم.';
    if (iq >= 90) return 'في المتوسط. ده طبيعي: معظم الناس بيقعوا في سؤالين تلاتة من الأسئلة اللي محتاجة تفكير غير مباشر.';
    if (iq >= 80) return 'أقل من المتوسط في الاختبار ده. الوقت والتركيز بيفرقوا كتير، جرب تاني وانت مرتاح وشوف الفرق.';
    return 'الاختبار ده مش مقياس لذكاءك، خصوصاً لو كنت مستعجل أو مش مركز. بص على المراجعة تحت، وهتلاقي الأنواع اللي محتاجة تدريب.';
}

function show(phase) {
    state.phase = phase;
    el('intro').hidden = phase !== 'intro';
    el('quiz').hidden = phase !== 'quiz';
    el('result').hidden = phase !== 'result';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTest() {
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.index = 0;
    state.remaining = TOTAL_SECONDS;
    state.elapsed = 0;
    state.reviewOpen = false;
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(tick, 1000);
    show('quiz');
    renderQuiz();
    updateTimer();
}

function tick() {
    state.remaining -= 1;
    if (state.remaining <= 0) {
        state.remaining = 0;
        updateTimer();
        finishTest();
        return;
    }
    updateTimer();
}

function updateTimer() {
    const timer = el('timer');
    timer.textContent = clock(state.remaining);
    timer.classList.toggle('is-low', state.remaining <= 120);
}

function renderQuiz() {
    const question = QUESTIONS[state.index];
    const chosen = state.answers[state.index];

    el('progress-text').textContent = 'السؤال ' + (state.index + 1) + ' من ' + QUESTIONS.length;
    el('progress-fill').style.width = ((state.index + 1) / QUESTIONS.length) * 100 + '%';
    el('question-cat').textContent = question.cat;
    el('question-text').textContent = question.q;

    const options = el('options');
    options.textContent = '';
    question.options.forEach((option, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'option';
        button.setAttribute('aria-pressed', String(chosen === i));
        if (chosen === i) button.classList.add('is-selected');

        const key = document.createElement('span');
        key.className = 'option-key';
        key.textContent = String(i + 1);

        const label = document.createElement('span');
        label.className = 'option-label';
        label.textContent = option;

        button.append(key, label);
        button.addEventListener('click', () => selectOption(i));
        options.append(button);
    });

    el('prev').disabled = state.index === 0;
    el('next').textContent = state.index === QUESTIONS.length - 1 ? 'اعرض النتيجة' : 'التالي';

    renderChips();
    const answered = state.answers.filter((value) => value !== null).length;
    el('hint').textContent = 'جاوبت ' + answered + ' من ' + QUESTIONS.length + '. الأرقام دي بتوديك لأي سؤال فات. على الكيبورد: من 1 لـ4 للاختيار، وEnter للسؤال اللي بعده.';
}

function renderChips() {
    const chips = el('chips');
    chips.textContent = '';
    QUESTIONS.forEach((_, i) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip';
        chip.textContent = String(i + 1);
        chip.setAttribute('aria-label', 'سؤال ' + (i + 1));
        if (state.answers[i] !== null) chip.classList.add('is-answered');
        if (i === state.index) {
            chip.classList.add('is-current');
            chip.setAttribute('aria-current', 'true');
        }
        chip.addEventListener('click', () => {
            state.index = i;
            renderQuiz();
            document.getElementById('quiz').scrollIntoView({ block: 'start', behavior: 'smooth' });
        });
        chips.append(chip);
    });
}

function selectOption(optionIndex) {
    state.answers[state.index] = optionIndex;
    renderQuiz();
}

function next() {
    if (state.index === QUESTIONS.length - 1) {
        finishTest();
        return;
    }
    state.index += 1;
    renderQuiz();
    document.getElementById('quiz').scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function prev() {
    if (state.index === 0) return;
    state.index -= 1;
    renderQuiz();
}

function finishTest() {
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
    state.elapsed = TOTAL_SECONDS - state.remaining;
    show('result');
    renderResult();
}

function scoreOf() {
    return QUESTIONS.reduce((total, question, i) => total + (state.answers[i] === question.answer ? 1 : 0), 0);
}

function renderResult() {
    const score = scoreOf();
    const { iq, percentile } = estimate(score);
    const answered = state.answers.filter((value) => value !== null).length;

    el('result-iq').textContent = String(iq);
    el('result-pct').textContent = percentile >= 1
        ? 'أعلى من ' + percentile + '% من الناس'
        : 'أقل من 1% من الناس';
    el('result-band').textContent = bandFor(iq) + ' · ' + score + ' من ' + QUESTIONS.length + ' صح';
    el('result-note').textContent = noteFor(iq, score);
    el('result-raw').textContent = score + ' من ' + QUESTIONS.length;
    el('result-time').textContent = clock(state.elapsed);
    el('result-skipped').textContent = String(QUESTIONS.length - answered);

    const catRows = el('result-cats');
    catRows.textContent = '';
    CATEGORIES.forEach((name) => {
        const items = QUESTIONS.map((question, i) => ({ question, i })).filter((entry) => entry.question.cat === name);
        const correct = items.filter((entry) => state.answers[entry.i] === entry.question.answer).length;
        const percent = Math.round((correct / items.length) * 100);

        const row = document.createElement('div');
        row.className = 'cat-row';

        const label = document.createElement('span');
        label.className = 'cat-name';
        label.textContent = name;

        const bar = document.createElement('span');
        bar.className = 'cat-bar';
        const fill = document.createElement('span');
        fill.style.width = percent + '%';
        bar.append(fill);

        const value = document.createElement('b');
        value.textContent = correct + '/' + items.length;

        row.append(label, bar, value);
        catRows.append(row);
    });

    el('review-list').hidden = !state.reviewOpen;
    el('review-toggle').textContent = state.reviewOpen ? 'اخفي المراجعة' : 'اعرض كل الأسئلة وإجاباتها';
    renderReview();
}

function renderReview() {
    const list = el('review-list');
    list.textContent = '';
    QUESTIONS.forEach((question, i) => {
        const mine = state.answers[i];
        const ok = mine === question.answer;

        const item = document.createElement('div');
        item.className = 'review-item ' + (ok ? 'is-ok' : 'is-bad');

        const head = document.createElement('p');
        head.className = 'review-head';
        const title = document.createElement('span');
        title.textContent = 'سؤال ' + (i + 1) + ' · ' + question.cat;
        const mark = document.createElement('span');
        mark.className = 'mark ' + (ok ? 'is-ok' : 'is-bad');
        mark.textContent = ok ? 'صح' : mine === null ? 'مفيش إجابة' : 'غلط';
        head.append(title, mark);

        const text = document.createElement('p');
        text.className = 'review-q';
        text.textContent = question.q;

        const mineLine = document.createElement('p');
        mineLine.className = 'review-line';
        mineLine.textContent = 'إجابتك: ' + (mine === null ? 'مفيش' : question.options[mine]);

        item.append(head, text, mineLine);

        if (!ok) {
            const rightLine = document.createElement('p');
            rightLine.className = 'review-line right';
            rightLine.textContent = 'الصح: ' + question.options[question.answer];
            item.append(rightLine);
        }

        const why = document.createElement('p');
        why.className = 'review-why';
        why.textContent = question.why;
        item.append(why);

        list.append(item);
    });
}

el('start').addEventListener('click', startTest);
el('retake').addEventListener('click', startTest);
el('next').addEventListener('click', next);
el('prev').addEventListener('click', prev);
el('review-toggle').addEventListener('click', () => {
    state.reviewOpen = !state.reviewOpen;
    el('review-list').hidden = !state.reviewOpen;
    el('review-toggle').textContent = state.reviewOpen ? 'اخفي المراجعة' : 'اعرض كل الأسئلة وإجاباتها';
});

window.addEventListener('keydown', (event) => {
    if (state.phase !== 'quiz') return;
    const tag = event.target && event.target.tagName;
    if (tag === 'BUTTON' && (event.key === 'Enter' || event.key === ' ')) return;
    if (event.key >= '1' && event.key <= '4') {
        const choice = Number(event.key) - 1;
        if (choice < QUESTIONS[state.index].options.length) selectOption(choice);
    } else if (event.key === 'Enter') {
        event.preventDefault();
        next();
    } else if (event.key === 'ArrowRight') {
        prev();
    } else if (event.key === 'ArrowLeft') {
        next();
    }
});
