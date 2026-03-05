/* ===== BoneWise — Interactive JavaScript ===== */

// ===== Floating Particles =====
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#06d6a0', '#118ab2', '#7c3aed', '#ef476f', '#ffd166'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 6 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.animationDuration = (Math.random() * 20 + 15) + 's';
        p.style.animationDelay = (Math.random() * 15) + 's';
        container.appendChild(p);
    }
}
createParticles();

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Menu =====
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    const icon = mobileMenu.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        const icon = mobileMenu.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// ===== Active Nav Link =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(update);
            else counter.textContent = target;
        }
        requestAnimationFrame(update);
    });
}

const heroObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ===== Age Group Tabs =====
const ageTabs = document.querySelectorAll('.age-tab');
const ageContents = document.querySelectorAll('.age-content');

ageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const age = tab.getAttribute('data-age');
        ageTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        ageContents.forEach(c => c.classList.remove('active'));
        document.getElementById('age-' + age).classList.add('active');
    });
});

// ===== Scroll Reveal Animation =====
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.info-card, .disease-card, .rural-card, .meal-card, .problem-card, .solution-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ===== Q&A Knowledge Base =====
const knowledgeBase = [
    {
        keywords: ['strong', 'strengthen', 'make bones strong', 'strong bones', 'healthy bones', 'bone strength'],
        answer: `<h4>🦴 How to Make Bones Strong Naturally</h4>
<ul>
    <li><strong>Eat calcium-rich foods daily:</strong> Ragi (finger millet), sesame seeds, moringa leaves, curd, dried fish, and amaranth greens.</li>
    <li><strong>Get Vitamin D from sunlight:</strong> 15–20 minutes of morning sun (7–9 AM) — it's free and the best source!</li>
    <li><strong>Do weight-bearing exercise:</strong> Walking, running, farming, kabaddi, skipping rope — all strengthen bones.</li>
    <li><strong>Avoid tobacco and alcohol:</strong> Both weaken bones significantly.</li>
    <li><strong>Eat protein:</strong> Dal, eggs, milk, paneer — protein is essential for bone structure.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Ragi has more calcium than milk! Make ragi roti, dosa, or porridge daily. Add sesame chutney to meals. Walk 30 minutes every morning.</div>`
    },
    {
        keywords: ['calcium', 'calcium food', 'calcium rich', 'best calcium', 'most calcium', 'calcium source'],
        answer: `<h4>🥛 Best Calcium-Rich Foods (Affordable & Local)</h4>
<ul>
    <li><strong>Sesame Seeds (Til):</strong> 975mg per 100g — the RICHEST source! Make til laddoo or chutney.</li>
    <li><strong>Moringa (Drumstick) Leaves:</strong> 440mg per 100g — grows free in backyards. Use in sambar or chutney.</li>
    <li><strong>Ragi (Finger Millet):</strong> 344mg per 100g — more calcium than milk! Make ragi roti or porridge.</li>
    <li><strong>Horse Gram (Kulthi Dal):</strong> 287mg per 100g — cheap and widely available.</li>
    <li><strong>Amaranth (Chaulai) Leaves:</strong> 215mg per 100g — grows wild in rural areas, free!</li>
    <li><strong>Curd/Buttermilk:</strong> 149mg per 100g — homemade, very affordable.</li>
    <li><strong>Dried Small Fish:</strong> 500+ mg per 100g — excellent source if available in your area.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> You don't need expensive supplements! A daily diet of ragi roti + drumstick sambar + sesame chutney + buttermilk provides 1000+ mg calcium — more than the daily requirement.</div>`
    },
    {
        keywords: ['osteoporosis', 'prevent osteoporosis', 'porous bones', 'bone thinning', 'bone loss'],
        answer: `<h4>🦴 How to Prevent Osteoporosis</h4>
<p>Osteoporosis makes bones porous and fragile. Here's how to prevent it:</p>
<ul>
    <li><strong>Build bone before 30:</strong> Eat calcium-rich foods and exercise in youth — this builds your "bone bank."</li>
    <li><strong>Daily calcium intake:</strong> Adults need 1000–1200mg/day. Eat ragi, sesame, moringa, curd, dried fish.</li>
    <li><strong>Vitamin D:</strong> 20 min morning sunlight daily. Without Vitamin D, calcium can't be absorbed.</li>
    <li><strong>Weight-bearing exercise:</strong> Walking 30 min daily reduces risk by 40%.</li>
    <li><strong>Avoid smoking & alcohol:</strong> Both accelerate bone loss dramatically.</li>
    <li><strong>For women after menopause:</strong> Bone loss speeds up. Double your calcium intake. Ask PHC doctor about calcium tablets (free under govt. schemes).</li>
    <li><strong>Get screened:</strong> Attend government health camps for free bone density testing (DEXA scan).</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Osteoporosis is called the "silent disease" — no symptoms until a fracture. Women over 45 and men over 55 should ask for a bone density check at the next health camp.</div>`
    },
    {
        keywords: ['knee', 'knee pain', 'knee hurt', 'knee problem', 'joint pain', 'joints'],
        answer: `<h4>🦵 Why Do Knees Hurt? Causes & Rural Solutions</h4>
<p><strong>Common causes:</strong></p>
<ul>
    <li><strong>Osteoarthritis:</strong> Wear and tear of knee cartilage — most common in people over 40, especially if you do heavy physical labor or prolonged squatting.</li>
    <li><strong>Vitamin D deficiency:</strong> Causes bone and joint pain. Very common in rural areas.</li>
    <li><strong>Overweight:</strong> Every extra kg puts 4x pressure on knees.</li>
    <li><strong>Injury:</strong> Old injuries from farming, falls, or accidents.</li>
</ul>
<h4>✅ Solutions for Rural Areas:</h4>
<ul>
    <li><strong>Turmeric milk (Haldi doodh):</strong> Drink warm turmeric milk daily — natural anti-inflammatory.</li>
    <li><strong>Hot compress:</strong> Warm water cloth on knees for 15 min, twice daily.</li>
    <li><strong>Avoid prolonged squatting:</strong> Use a low stool (pidha/muda) for farming and household tasks.</li>
    <li><strong>Gentle exercise:</strong> Walking, cycling, gentle knee bends — strengthen muscles around the knee.</li>
    <li><strong>Weight management:</strong> Reduce fried foods. Eat more vegetables and dal.</li>
    <li><strong>Free treatment:</strong> Visit CHC or District Hospital for free painkillers and physiotherapy.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Don't ignore knee pain — early treatment prevents knee replacement surgery later. Turmeric + warm compress + gentle exercise work wonders!</div>`
    },
    {
        keywords: ['fracture', 'broken bone', 'bone break', 'after fracture', 'bone fracture', 'haddi toot'],
        answer: `<h4>🏥 What to Do After a Bone Fracture</h4>
<h4>⚠️ Immediate Steps:</h4>
<ul>
    <li><strong>DON'T move the person unnecessarily</strong> — moving can worsen the fracture.</li>
    <li><strong>Immobilize the limb:</strong> Use a bamboo stick, wooden plank, or rolled newspaper as a splint. Tie gently with cloth.</li>
    <li><strong>Call 108 (free ambulance)</strong> or transport to nearest government hospital.</li>
    <li><strong>For open fractures (bone visible):</strong> Cover with a clean cloth. Don't push the bone back in.</li>
</ul>
<h4>🍽️ Recovery Diet (After Treatment):</h4>
<ul>
    <li><strong>High calcium:</strong> Ragi porridge, sesame laddoo, curd, moringa leaves, dried fish.</li>
    <li><strong>Protein:</strong> Eggs, dal, milk, paneer — protein rebuilds bone tissue.</li>
    <li><strong>Vitamin C:</strong> Amla (Indian gooseberry), lemon, guava — helps collagen formation for bone healing.</li>
    <li><strong>Vitamin D:</strong> Morning sunlight, 20 minutes daily.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Government hospitals provide FREE X-ray, plaster, and surgery. Don't go to untrained bone-setters — improper setting can cause lifelong deformity. Dial 108 for free ambulance.</div>`
    },
    {
        keywords: ['how much calcium', 'calcium need', 'calcium daily', 'daily calcium', 'calcium requirement'],
        answer: `<h4>📊 Daily Calcium Requirements by Age</h4>
<ul>
    <li><strong>Babies (0–6 months):</strong> 200mg (from breast milk)</li>
    <li><strong>Babies (7–12 months):</strong> 260mg</li>
    <li><strong>Children (1–3 years):</strong> 700mg</li>
    <li><strong>Children (4–8 years):</strong> 1000mg</li>
    <li><strong>Teens (9–18 years):</strong> 1300mg (highest need!)</li>
    <li><strong>Adults (19–50 years):</strong> 1000mg</li>
    <li><strong>Women over 50:</strong> 1200mg</li>
    <li><strong>Men over 70:</strong> 1200mg</li>
    <li><strong>Pregnant/Breastfeeding:</strong> 1000–1300mg</li>
</ul>
<h4>✅ How to Meet This with Local Foods:</h4>
<p>A simple daily plan: Ragi roti (2) = ~400mg + Curd (1 bowl) = ~150mg + Sesame chutney (1 tbsp) = ~90mg + Drumstick sambar = ~200mg + Buttermilk (1 glass) = ~120mg = <strong>~960mg calcium!</strong></p>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> You can meet your entire daily calcium need with locally available, affordable foods. No expensive supplements needed if you eat ragi, sesame, and moringa regularly!</div>`
    },
    {
        keywords: ['cracking', 'knuckles', 'crack knuckles', 'popping joints', 'joint crack'],
        answer: `<h4>🤔 Is Cracking Knuckles Bad for Bones?</h4>
<p><strong>Short answer: No, cracking knuckles does NOT cause arthritis or damage bones.</strong></p>
<ul>
    <li>The popping sound comes from gas bubbles bursting in the joint fluid — not from bones breaking.</li>
    <li>Multiple scientific studies have confirmed that habitual knuckle cracking does NOT increase arthritis risk.</li>
    <li>However, excessive cracking may slightly reduce grip strength over time.</li>
    <li>If cracking is accompanied by <strong>pain, swelling, or stiffness</strong>, consult a doctor — that could indicate an actual joint problem.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Don't worry about cracking sounds. But if any joint is painful, swollen, or stiff, visit the nearest PHC for a check-up. Joint problems caught early are easier to treat.</div>`
    },
    {
        keywords: ['exercise', 'bone exercise', 'best exercise', 'workout', 'physical activity'],
        answer: `<h4>💪 Best Exercises for Bone Health</h4>
<p><strong>Weight-bearing exercises</strong> are best — they make your bones work against gravity, stimulating them to grow stronger.</p>
<h4>✅ Easy Exercises (No Gym Needed!):</h4>
<ul>
    <li><strong>Walking:</strong> 30 minutes daily — the simplest and most effective! Reduces hip fracture risk by 40%.</li>
    <li><strong>Running/Jogging:</strong> Excellent for younger people. Even short runs help.</li>
    <li><strong>Climbing stairs:</strong> Great for hip and leg bones.</li>
    <li><strong>Skipping rope:</strong> Excellent for children and teens.</li>
    <li><strong>Farming activities:</strong> Digging, plowing, carrying — all strengthen bones naturally!</li>
    <li><strong>Traditional sports:</strong> Kabaddi, kho-kho, cricket — perfect bone-strengthening activities.</li>
    <li><strong>Dancing:</strong> Traditional folk dances are excellent weight-bearing exercise.</li>
    <li><strong>Hanging from tree branches:</strong> Strengthens arms, shoulders, and spine.</li>
</ul>
<h4>For Elderly:</h4>
<ul>
    <li>Gentle walking with a stick</li>
    <li>Chair exercises (seated arm raises, leg lifts)</li>
    <li>Standing on one leg (hold a wall for balance)</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> You don't need a gym! Daily farming work, walking, and playing traditional sports are the best exercises for bones. The key is being active EVERY DAY.</div>`
    },
    {
        keywords: ['vitamin d', 'sunlight', 'sun', 'vitamin d naturally', 'without supplements', 'dhoop'],
        answer: `<h4>☀️ How to Get Vitamin D Without Supplements</h4>
<p><strong>Sunlight is the BEST and FREE source of Vitamin D!</strong> Your skin makes Vitamin D when exposed to sunlight.</p>
<h4>✅ How to Get Enough:</h4>
<ul>
    <li><strong>Best time:</strong> 7 AM – 9 AM (morning sun is gentle and most effective).</li>
    <li><strong>Duration:</strong> 15–20 minutes daily is enough for most people.</li>
    <li><strong>Expose:</strong> Arms, legs, and face — the more skin exposed, the more Vitamin D produced.</li>
    <li><strong>Don't use sunscreen</strong> during this short period (sunscreen blocks Vitamin D production).</li>
    <li><strong>Dark skin needs more:</strong> People with darker skin need 25–30 minutes.</li>
</ul>
<h4>🍽️ Food Sources of Vitamin D:</h4>
<ul>
    <li>Eggs (especially yolk)</li>
    <li>Fish (rohu, catla, sardines)</li>
    <li>Mushrooms (dried in sunlight have more Vitamin D)</li>
    <li>Fortified milk (if available)</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Rural people have an advantage — they spend more time outdoors! Just 15 minutes of morning sun while doing farm work or sitting in the courtyard is enough. Make sure babies and elderly also get daily sunlight.</div>`
    },
    {
        keywords: ['bowed legs', 'bow legs', 'child legs', 'curved legs', 'legs bent', 'teda pair'],
        answer: `<h4>🦵 My Child Has Bowed Legs — What to Do?</h4>
<h4>First, Don't Panic!</h4>
<ul>
    <li><strong>Bowed legs are NORMAL in babies and toddlers (0–2 years).</strong> Most children's legs straighten by age 3–4 naturally.</li>
    <li><strong>When to worry:</strong> If bowing doesn't improve after age 3, gets worse, affects only one leg, or the child has pain.</li>
</ul>
<h4>⚠️ If It's Rickets (Vitamin D Deficiency):</h4>
<p>Common cause of bowed legs in rural children. Signs: bowed legs + soft skull + delayed teeth + bone pain.</p>
<h4>✅ Treatment (Rural-Friendly):</h4>
<ul>
    <li><strong>Morning sunlight:</strong> 15–20 minutes daily — the most important treatment!</li>
    <li><strong>Ragi porridge/roti:</strong> Rich in calcium. Give daily after 6 months of age.</li>
    <li><strong>Vitamin D drops:</strong> Available FREE at Anganwadi centers and PHCs for children.</li>
    <li><strong>Mother's diet:</strong> If breastfeeding, mother should eat drumstick leaves, ragi, sesame, curd.</li>
    <li><strong>Visit PHC:</strong> Doctor can provide Vitamin D supplements and monitor improvement.</li>
    <li><strong>DON'T use traditional leg-binding methods</strong> — they don't work and can harm the child.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Most bowed legs in rural children are due to Vitamin D deficiency (rickets). The cure is simple and FREE — sunlight + ragi + Vitamin D drops from Anganwadi. Take the child to PHC for proper assessment.</div>`
    },
    {
        keywords: ['back pain', 'lower back', 'spine pain', 'kamar dard', 'peeth dard'],
        answer: `<h4>🔙 Back Pain — Causes & Rural Solutions</h4>
<h4>Common Causes:</h4>
<ul>
    <li><strong>Muscle strain:</strong> From heavy lifting, farming, or prolonged bending.</li>
    <li><strong>Poor posture:</strong> Sitting or bending incorrectly for long periods.</li>
    <li><strong>Vitamin D/Calcium deficiency:</strong> Very common cause in rural areas.</li>
    <li><strong>Osteoporosis:</strong> In elderly, compression fractures cause chronic back pain.</li>
    <li><strong>Disc problems:</strong> Slipped disc from heavy lifting.</li>
</ul>
<h4>✅ Rural Solutions:</h4>
<ul>
    <li><strong>Hot compress:</strong> Warm cloth or hot water bottle on the back — 15 min, twice daily.</li>
    <li><strong>Mustard oil massage:</strong> Warm mustard oil massage provides significant relief.</li>
    <li><strong>Turmeric milk:</strong> Natural anti-inflammatory. Drink before bed.</li>
    <li><strong>Correct lifting technique:</strong> Bend knees, keep back straight. Never lift with a bent back.</li>
    <li><strong>Firm mattress:</strong> Sleep on a firm surface (coir/jute mattress). Avoid soft beds.</li>
    <li><strong>Calcium-rich diet:</strong> Ragi, sesame, moringa, curd daily.</li>
    <li><strong>Morning sunlight:</strong> 20 min daily for Vitamin D.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> 80% of back pain improves with rest, hot compress, good posture, and proper nutrition. Visit PHC if pain lasts more than 2 weeks or if you have numbness/weakness in legs.</div>`
    },
    {
        keywords: ['pregnancy', 'pregnant', 'garbhavati', 'baby bones', 'mother bone'],
        answer: `<h4>🤰 Bone Health During Pregnancy</h4>
<p>The growing baby needs a LOT of calcium — if the mother doesn't get enough from food, the baby takes it from her bones!</p>
<h4>✅ What to Do:</h4>
<ul>
    <li><strong>Calcium-rich diet:</strong> Ragi, sesame seeds, curd, moringa leaves, dried fish, milk — every meal should have a calcium source.</li>
    <li><strong>IFA + Calcium tablets:</strong> Available FREE from Anganwadi and PHC. Take them daily as prescribed.</li>
    <li><strong>Morning sunlight:</strong> 20 min daily — sit in the courtyard or verandah.</li>
    <li><strong>Protein foods:</strong> Eggs, dal, milk, paneer — needed for baby's bone development.</li>
    <li><strong>Gentle exercise:</strong> Walking is excellent during pregnancy. Stay active.</li>
    <li><strong>Birth spacing:</strong> Wait at least 3 years between pregnancies to let your bones recover.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Don't skip the free IFA and Calcium tablets from Anganwadi! Eat ragi daily — it has more calcium than milk. Multiple pregnancies without proper calcium intake can permanently weaken your bones.</div>`
    },
    {
        keywords: ['old age', 'elderly', 'budha', 'senior', 'aged', 'buzurg'],
        answer: `<h4>🧓 Bone Care for Elderly (65+ Years)</h4>
<p>Bones are at their weakest in old age. Fall prevention is as important as nutrition.</p>
<h4>✅ Essential Steps:</h4>
<ul>
    <li><strong>Fall-proof your home:</strong> Remove loose mats, ensure lighting at night, install ropes near toilet/bed.</li>
    <li><strong>Use a walking stick:</strong> Reduces fall risk by 30%. Use it always, even indoors.</li>
    <li><strong>Calcium diet:</strong> Ragi kanji, curd rice, sesame chutney, moringa — easy to chew and digest.</li>
    <li><strong>Morning sunlight:</strong> Sit outside for 20 min daily.</li>
    <li><strong>Gentle exercise:</strong> Chair exercises, gentle walking with support.</li>
    <li><strong>Night safety:</strong> Keep a torch near the bed. Use bedside urinal to avoid walking at night.</li>
    <li><strong>Review medicines:</strong> Some medicines cause dizziness — ask PHC doctor to check.</li>
    <li><strong>Emergency number:</strong> Keep 108 (free ambulance) number visible near the phone.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Hip fractures in the elderly are life-threatening. Prevention is better than cure — make the home safe, use a walking stick, and eat calcium-rich foods daily. Surgery is available FREE under Ayushman Bharat at government hospitals.</div>`
    },
    {
        keywords: ['child', 'children', 'kids', 'bachche', 'baby', 'infant'],
        answer: `<h4>👶 Bone Health for Babies & Children</h4>
<h4>Babies (0–2 years):</h4>
<ul>
    <li><strong>Breastfeed exclusively</strong> for 6 months — breast milk provides the best nutrition.</li>
    <li><strong>Morning sunlight:</strong> 10–15 min daily exposure for Vitamin D.</li>
    <li><strong>After 6 months:</strong> Start ragi porridge — best calcium source for babies.</li>
    <li><strong>Get Vitamin D drops</strong> from Anganwadi center (free!).</li>
</ul>
<h4>Children (3–12 years):</h4>
<ul>
    <li><strong>Daily diet:</strong> Milk/curd + ragi roti + green leafy vegetables + eggs.</li>
    <li><strong>Outdoor play:</strong> At least 1 hour daily — running, climbing, sports.</li>
    <li><strong>For growing pains:</strong> Warm oil massage + warm compress at night.</li>
    <li><strong>Avoid junk food:</strong> Chips and cold drinks reduce calcium absorption.</li>
</ul>
<div class="rural-highlight">💡 <strong>Rural Tip:</strong> Rural children have an advantage — outdoor play and fresh food! Make sure they eat ragi, drink milk/buttermilk, and play outside daily. This builds strong bones for life.</div>`
    }
];

// Default/fallback answer
const defaultAnswer = `<h4>🔍 Information Not Found</h4>
<p>I don't have a specific answer for that question yet. Here are some general bone health tips:</p>
<ul>
    <li><strong>Eat calcium-rich foods:</strong> Ragi, sesame seeds, moringa leaves, curd, dried fish.</li>
    <li><strong>Get sunlight daily:</strong> 15–20 minutes of morning sun for Vitamin D.</li>
    <li><strong>Exercise regularly:</strong> Walking, running, farming — any weight-bearing activity helps.</li>
    <li><strong>Visit your nearest PHC/CHC</strong> for specific bone problems — treatment is often free.</li>
</ul>
<div class="rural-highlight">💡 <strong>Helplines:</strong> Health Helpline: <strong>104</strong> | Emergency: <strong>108</strong> | Ayushman Bharat: <strong>14555</strong></div>
<p>Try asking about specific topics like: calcium foods, osteoporosis, knee pain, fractures, vitamin D, exercises, or bone health for specific age groups.</p>`;

// ===== Search & Answer Engine =====
function findAnswer(query) {
    const q = query.toLowerCase().trim();
    let bestMatch = null;
    let bestScore = 0;

    knowledgeBase.forEach(item => {
        let score = 0;
        item.keywords.forEach(keyword => {
            if (q.includes(keyword.toLowerCase())) {
                score += keyword.length;
            }
            const words = keyword.toLowerCase().split(' ');
            words.forEach(w => {
                if (q.includes(w) && w.length > 2) score += 1;
            });
        });
        if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
        }
    });

    return bestScore > 2 ? bestMatch.answer : defaultAnswer;
}

// ===== Q&A Event Handlers =====
const questionInput = document.getElementById('questionInput');
const askBtn = document.getElementById('askBtn');
const answerBox = document.getElementById('answerBox');
const answerContent = document.getElementById('answerContent');

async function showAnswer(query) {
    answerContent.innerHTML = '<div style="text-align: center; color: var(--text-secondary); padding: 20px;"><i class="fas fa-spinner fa-spin" style="font-size: 2rem; margin-bottom: 10px; color: var(--accent-1);"></i><br>Finding the best answer for you...</div>';
    answerBox.style.display = 'block';
    answerBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    try {
        const response = await fetch('/api/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ question: query })
        });

        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        answerContent.innerHTML = data.answer;
    } catch (error) {
        console.error('Error fetching answer:', error);
        answerContent.innerHTML = '<h4>⚠️ Connection Error</h4><p>Could not connect to the server. Please check your internet connection and try again.</p>';
    }
}

askBtn.addEventListener('click', () => {
    const q = questionInput.value.trim();
    if (q) showAnswer(q);
});

questionInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const q = questionInput.value.trim();
        if (q) showAnswer(q);
    }
});

document.querySelectorAll('.q-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        const q = tag.getAttribute('data-q');
        questionInput.value = q;
        showAnswer(q);
    });
});

// ===== Smooth Anchor Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('🦴 BoneWise loaded successfully!');
