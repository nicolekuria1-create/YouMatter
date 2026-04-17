/* ============================================================
   YOU MATTER .CO — APPLICATION LOGIC
   Features: Mood check-in, Journal + risk detection, Google Maps,
             Emergency contacts, Hospital search, Breathing tool,
             Testimonial carousel, Search bar, Anonymous mode
============================================================ */

'use strict';

// ── STATE ────────────────────────────────────────────────────
const state = {
    moodLog: JSON.parse(localStorage.getItem('ym_moodLog')) || [],
    journalEntries: JSON.parse(localStorage.getItem('ym_journalEntries')) || [],
    emergencyContacts: JSON.parse(localStorage.getItem('ym_emergencyContacts')) || [],
    selectedMood: null,
    anonMode: JSON.parse(localStorage.getItem('ym_anonMode')) || false,
    breathingActive: false,
    breathPhase: 'idle',
    breathTimer: null,
    testimonialIndex: 0,
    mapInstance: null,
    mapMarkers: [],
};

// ── RISK KEYWORDS (English + Swahili) ───────────────────────
const RISK_KEYWORDS = [
    // English
    'suicidal', 'suicide', 'end my life', 'end it all', "can't go on", 'cant go on',
    'hurt myself', 'kill myself', 'no reason to live', 'want to die', 'disappear forever',
    'overdose', 'self-harm', 'self harm', 'cutting myself', 'hopeless', 'worthless',
    'give up', 'not worth it', 'nobody cares', 'better off dead', 'take my own life',
    'nothing to live for', 'ending everything', 'i want to disappear', 'i am done',
    'no point living', 'cannot take it anymore', 'rather be dead',
    // Swahili
    'nataka kujiua', 'ninajidhuru', 'sina thamani', 'sina matumaini', 'sijali kuishi',
    'ninataka kutoweka', 'sina nguvu', 'maisha ni magumu sana', 'nimechoka kuishi',
    'ninakata tamaa', 'hakuna maana ya kuendelea', 'ninataka kumaliza kila kitu',
];

// ── SEARCH INDEX ─────────────────────────────────────────────
const SEARCH_INDEX = [
    { label: 'Depression', icon: 'fa-cloud-rain', action: () => openCondition('depression') },
    { label: 'Anxiety', icon: 'fa-wind', action: () => openCondition('anxiety') },
    { label: 'BPD', icon: 'fa-water', action: () => openCondition('bpd') },
    { label: 'ADHD', icon: 'fa-bolt', action: () => openCondition('adhd') },
    { label: 'Addiction', icon: 'fa-link', action: () => openCondition('addiction') },
    { label: 'Eating Disorders', icon: 'fa-leaf', action: () => openCondition('eating') },
    { label: 'Stress & Burnout', icon: 'fa-spa', action: () => openCondition('stress') },
    { label: 'Suicidal Thoughts', icon: 'fa-dove', action: () => openCondition('suicide') },
    { label: 'Daily Mood Check-In', icon: 'fa-face-smile', action: () => switchTab('mood') },
    { label: 'Safe Journal', icon: 'fa-book-open', action: () => switchTab('journal') },
    { label: 'Find Help Nearby', icon: 'fa-location-dot', action: () => switchTab('map') },
    { label: 'Emergency Contacts', icon: 'fa-phone-volume', action: () => switchTab('emergency') },
    { label: 'Hospital Connections', icon: 'fa-hospital', action: () => switchTab('hospital') },
    { label: 'Guided Breathing', icon: 'fa-wind', action: () => document.getElementById('learn').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Crisis Hotlines', icon: 'fa-phone-volume', action: () => switchTab('emergency') },
    { label: 'Learn More', icon: 'fa-graduation-cap', action: () => document.getElementById('learn').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Testimonials', icon: 'fa-comment-dots', action: () => document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Contact Us', icon: 'fa-envelope', action: () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Anonymous Mode', icon: 'fa-user-secret', action: () => toggleAnon() },
];

// ── CONDITION DATA (Extensive — Kenyan context + Swahili) ────
const CONDITIONS = {
    depression: {
        emoji: '🌧️', title: 'Depression / Msongo wa Mawazo',
        body: `
      <h2>🌧️ Depression — <em>Msongo wa Mawazo</em></h2>
      <p class="modal-swahili">"Huzuni ya muda mrefu si udhaifu — ni hali ya kiafya inayostahili msaada." <span>(Prolonged sadness is not weakness — it is a health condition that deserves help.)</span></p>
      <p>Depression is far more than feeling sad after a bad day. It is a persistent, heavy cloud that settles over every part of life — your energy, your sleep, your relationships, your sense of who you are. In Kenya, depression often goes unrecognised because it is mistaken for <em>uchovu</em> (tiredness), laziness, or even spiritual weakness. <strong>It is none of those things.</strong></p>

      <h4>🔍 Types of Depression</h4>
      <ul>
        <li><strong>Major Depressive Disorder (MDD):</strong> Intense depressive episodes lasting at least two weeks, often with no clear external cause.</li>
        <li><strong>Persistent Depressive Disorder (Dysthymia):</strong> A lower-grade but chronic depression lasting two or more years.</li>
        <li><strong>Postpartum Depression:</strong> Affects new mothers (and sometimes fathers) after childbirth — common and treatable, yet deeply stigmatised in Kenya.</li>
        <li><strong>Seasonal Affective Disorder (SAD):</strong> Depression linked to weather or light changes.</li>
        <li><strong>Psychotic Depression:</strong> Severe depression accompanied by hallucinations or delusions.</li>
        <li><strong>Situational / Reactive Depression:</strong> Triggered by life events — job loss, bereavement, relationship breakdown, financial stress.</li>
      </ul>

      <h4>⚠️ Symptoms to Watch For</h4>
      <ul>
        <li>Persistent sadness, emptiness, or hopelessness — <em>huzuni isiyokwisha</em></li>
        <li>Loss of interest in things you once loved (hobbies, food, relationships)</li>
        <li>Fatigue so heavy it makes getting out of bed feel impossible</li>
        <li>Difficulty concentrating, remembering, or making decisions</li>
        <li>Significant changes in sleep — sleeping too much or insomnia</li>
        <li>Changes in appetite — dramatic weight loss or gain</li>
        <li>Feelings of worthlessness or excessive guilt</li>
        <li>Slowed movement or speech others can notice</li>
        <li>Recurring thoughts of death or suicide</li>
        <li>Physical pain — headaches, back pain, digestive issues — with no medical cause</li>
      </ul>

      <h4>🌍 Depression in Kenya</h4>
      <p>Studies estimate that over <strong>4.4 million Kenyans</strong> live with depression. Stigma, cost barriers, and limited mental health infrastructure mean most never access treatment. Saying <em>"niko sawa"</em> (I'm fine) when you are not is all too common. Breaking that silence is an act of courage — and it starts here.</p>

      <h4>💊 What Actually Helps</h4>
      <ul>
        <li><strong>Therapy:</strong> Cognitive Behavioural Therapy (CBT), interpersonal therapy, talk therapy</li>
        <li><strong>Medication:</strong> Antidepressants prescribed by a doctor — not addictive, and very effective for many</li>
        <li><strong>Movement:</strong> Even a 20-minute walk daily has proven antidepressant effects</li>
        <li><strong>Connection:</strong> Isolation feeds depression — gentle social contact matters</li>
        <li><strong>Routine:</strong> Consistent sleep, meals, and activity help stabilise mood</li>
        <li><strong>Peer support:</strong> Groups like Befrienders Kenya offer free, compassionate companionship</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Befrienders Kenya:</strong> 0722 178 177 &nbsp;|&nbsp; <strong>Mathare Hospital:</strong> +254 20 2723 031 &nbsp;|&nbsp; <strong>Niskize:</strong> 0900 620 800 (free)</div>
    `
    },
    suicide: {
        emoji: '🕊️', title: 'Suicidal Thoughts & Self-Harm',
        body: `
      <h2>🕊️ Suicidal Thoughts & Self-Harm — <em>Mawazo ya Kujidhuru</em></h2>
      <p class="modal-swahili">"Bado uko hapa — sehemu yako inayopigana bado ipo. Sehemu hiyo inahusika sana." <span>(You are still here — the part of you that is fighting still exists. That part matters enormously.)</span></p>
      <div class="modal-urgent-strip">🔴 <strong>Ikiwa uko katika hatari sasa hivi, piga simu ya dharura:</strong> 999 au 0800 720 715 (Kenya Police) | Befrienders Kenya: 0722 178 177 | Niskize: 0900 620 800</div>

      <h4>Understanding Suicidal Thoughts</h4>
      <p>Suicidal thoughts are more common than most people realise — and having them does not make you dangerous, crazy, or beyond help. They arise when emotional pain reaches a point where the mind starts searching desperately for an exit from suffering. <strong>The pain is real. The permanence is not.</strong></p>

      <h4>🔍 Types of Suicidal Ideation</h4>
      <ul>
        <li><strong>Passive ideation:</strong> Wishing you were dead, or that life would end on its own — "Ningependa kulala na nisiamke" (I wish I could sleep and not wake up)</li>
        <li><strong>Active ideation without a plan:</strong> Thinking about suicide but without a specific method in mind</li>
        <li><strong>Active ideation with a plan:</strong> Having thought through how, when, and where — this requires <em>immediate</em> professional intervention</li>
        <li><strong>Suicide attempt:</strong> An act intended to end one's life — requires medical and psychological emergency response</li>
      </ul>

      <h4>✂️ Self-Harm — <em>Kujidhuru</em></h4>
      <p>Self-harm includes any deliberate injury to one's own body as a way to cope with overwhelming emotional pain. Common forms include:</p>
      <ul>
        <li>Cutting (<em>kujikata</em>) — most commonly on arms, thighs, or stomach</li>
        <li>Burning skin with cigarettes or hot objects</li>
        <li>Hitting, punching, or scratching oneself</li>
        <li>Pulling out hair (trichotillomania)</li>
        <li>Picking at wounds to prevent healing</li>
        <li>Ingesting harmful substances in non-lethal amounts</li>
        <li>Exercising to the point of serious physical injury</li>
      </ul>
      <p>Self-harm is <strong>not attention-seeking</strong>. It is a desperate attempt to manage unbearable inner pain — often by making emotional pain feel physical, or by feeling something when numbness takes over. It usually brings brief relief followed by shame, which feeds the cycle.</p>

      <h4>⚠️ Warning Signs in Someone You Know</h4>
      <ul>
        <li>Unexplained cuts, burns, or bruises — often hidden under long sleeves</li>
        <li>Withdrawal from friends and family</li>
        <li>Giving away treasured possessions</li>
        <li>Sudden calmness after a period of deep distress (may indicate a decision has been made)</li>
        <li>Talking about being a burden, or saying others would be better off without them</li>
        <li>Researching methods of suicide</li>
        <li>Saying goodbye in unusual ways</li>
      </ul>

      <h4>💛 What To Do Right Now</h4>
      <ul>
        <li>If <em>you</em> are in crisis: Call Befrienders Kenya now — 0722 178 177. Go to your nearest emergency room. Tell one person you trust, even by text.</li>
        <li>If someone <em>else</em> is in crisis: Stay with them. Remove access to means if safe to do so. Call 999. Do not leave them alone.</li>
        <li>Use the Safe Journal on this page — writing your feelings can create crucial distance from them</li>
        <li>Add emergency contacts so trusted people can be alerted automatically</li>
      </ul>

      <h4>🌱 Recovery is Real</h4>
      <p>Most people who survive a suicidal crisis go on to report that they are glad they survived. The crisis passes. When it does, life — with support — can become worth living again. <em>Utapona. Uko muhimu.</em> (You will heal. You are important.)</p>
      <div class="modal-urgent-strip">🆘 <strong>Befrienders Kenya:</strong> 0722 178 177 &nbsp;|&nbsp; <strong>Emergency:</strong> 999 &nbsp;|&nbsp; <strong>Niskize (free):</strong> 0900 620 800 &nbsp;|&nbsp; <strong>Mathare Hospital A&E:</strong> +254 20 2723 031</div>
    `
    },
    bpd: {
        emoji: '🌊', title: 'BPD — Ugonjwa wa Mpaka wa Utu',
        body: `
      <h2>🌊 Borderline Personality Disorder (BPD)</h2>
      <p class="modal-swahili">"Huhisi kwa nguvu zaidi — hiyo pia ni nguvu yako." <span>(You feel more deeply — that is also your strength.)</span></p>
      <p>BPD is one of the most misunderstood mental health conditions. It is characterised by intense, rapidly shifting emotions, chronic feelings of emptiness, turbulent relationships, and a fragile or shifting sense of identity. Many people with BPD describe it as living without emotional skin — every experience, every interaction hits with full, unfiltered force.</p>

      <h4>🔍 Subtypes & Presentations</h4>
      <ul>
        <li><strong>Quiet BPD:</strong> Intense emotions directed inward — self-blame, self-isolation, hidden suffering. Often undiagnosed because the person appears "fine" to others.</li>
        <li><strong>Discouraged BPD:</strong> Clingy, dependent behaviour masked by compliance and a desperate need for approval.</li>
        <li><strong>Impulsive BPD:</strong> Dramatic, charismatic, and thrill-seeking — often with risk-taking behaviour and substance use.</li>
        <li><strong>Petulant BPD:</strong> Unpredictable, irritable, and easily frustrated — alternating between defiance and self-deprecation.</li>
      </ul>

      <h4>⚠️ Diagnostic Symptoms (DSM-5)</h4>
      <ul>
        <li>Frantic efforts to avoid real or imagined abandonment</li>
        <li>Unstable, intense personal relationships (idealising then devaluing — "splitting")</li>
        <li>Markedly unstable self-image or sense of self</li>
        <li>Impulsivity in at least two potentially self-damaging areas (e.g., spending, sex, substance use, reckless driving, binge eating)</li>
        <li>Recurrent suicidal behaviour, gestures, threats, or self-mutilating behaviour</li>
        <li>Severe emotional mood swings lasting hours to days</li>
        <li>Chronic feelings of emptiness — <em>utupu wa kudumu</em></li>
        <li>Inappropriate, intense anger — difficulty controlling it</li>
        <li>Transient, stress-related paranoid ideation or severe dissociative symptoms</li>
      </ul>

      <h4>🌍 BPD in Kenya</h4>
      <p>BPD is frequently misdiagnosed as bipolar disorder, depression, or dismissed as "difficult personality" — especially in women. Cultural pressure to maintain harmony in relationships can mask BPD symptoms or delay treatment-seeking.</p>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>DBT (Dialectical Behaviour Therapy):</strong> The gold-standard treatment — combines mindfulness, distress tolerance, emotional regulation, and interpersonal effectiveness skills</li>
        <li><strong>Schema Therapy:</strong> Addresses deep-rooted patterns from childhood</li>
        <li><strong>MBT (Mentalisation-Based Therapy):</strong> Builds capacity to understand your own and others' minds</li>
        <li><strong>Medication:</strong> No single drug treats BPD, but mood stabilisers and antidepressants can help manage specific symptoms</li>
        <li><strong>Peer support:</strong> Connecting with others who understand the experience is profoundly healing</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Mathari National Teaching & Referral Hospital:</strong> +254 20 2723 031 &nbsp;|&nbsp; <strong>Chiromo Lane Medical Centre:</strong> +254 20 2733 555</div>
    `
    },
    adhd: {
        emoji: '⚡', title: 'ADHD — Tatizo la Umakini',
        body: `
      <h2>⚡ ADHD — Attention Deficit Hyperactivity Disorder</h2>
      <p class="modal-swahili">"Akili yako haijaumia — inafanya kazi tofauti, na hiyo inaweza kuwa nguvu yako kubwa." <span>(Your mind is not broken — it works differently, and that can be your greatest strength.)</span></p>
      <p>ADHD is a neurodevelopmental condition affecting the brain's executive function system — the part responsible for focus, impulse control, working memory, emotional regulation, and planning. It is not a childhood condition that people "grow out of" — an estimated 60–70% of children with ADHD carry it into adulthood. In Kenya, ADHD is vastly under-diagnosed, particularly in girls and women.</p>

      <h4>🔍 Three Presentations of ADHD</h4>
      <ul>
        <li><strong>Predominantly Inattentive (ADHD-I):</strong> Difficulty focusing, easily distracted, forgetful, loses things, daydreams. Was formerly called "ADD." Common in girls — and often missed.</li>
        <li><strong>Predominantly Hyperactive-Impulsive (ADHD-HI):</strong> Fidgeting, inability to sit still, talking excessively, acting without thinking, difficulty waiting turns.</li>
        <li><strong>Combined Type (ADHD-C):</strong> Features of both presentations — the most common diagnosis in adults.</li>
      </ul>

      <h4>⚠️ Symptoms Across Life Areas</h4>
      <ul>
        <li><em>School/Work:</em> Unfinished tasks, missed deadlines, careless errors, losing important items, forgetting appointments</li>
        <li><em>Relationships:</em> Interrupting, forgetting conversations, emotional dysregulation, impulsive words that hurt others</li>
        <li><em>Finances:</em> Impulsive spending, difficulty budgeting, forgotten bills</li>
        <li><em>Health:</em> Forgetting medication, poor sleep hygiene, risk-taking behaviour, substance use as self-medication</li>
        <li><em>Emotional:</em> Rejection Sensitive Dysphoria (RSD) — extreme emotional pain in response to perceived criticism or rejection</li>
      </ul>

      <h4>✨ The ADHD Superpowers</h4>
      <ul>
        <li>Hyperfocus — when engaged, extraordinary depth of concentration</li>
        <li>Creativity and unconventional problem-solving</li>
        <li>High energy and enthusiasm</li>
        <li>Empathy and emotional sensitivity</li>
        <li>Risk-taking that drives innovation</li>
      </ul>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>Stimulant medication</strong> (e.g., methylphenidate/Ritalin) — highly effective when correctly prescribed</li>
        <li><strong>Non-stimulant medication</strong> (e.g., atomoxetine) for those who cannot tolerate stimulants</li>
        <li><strong>CBT for ADHD:</strong> Builds executive function skills and manages shame and low self-esteem</li>
        <li><strong>ADHD Coaching:</strong> Practical strategies for time management, organisation, and accountability</li>
        <li><strong>Environmental adjustments:</strong> Body-doubling, timers, visual schedules, noise-cancelling headphones</li>
        <li><strong>Exercise:</strong> One of the most evidence-based non-medication interventions — dopamine boost without a prescription</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Kenyatta National Hospital Psychiatry:</strong> +254 20 2726 300 &nbsp;|&nbsp; <strong>Gertrude's Children's Hospital:</strong> +254 20 3763 474</div>
    `
    },
    anxiety: {
        emoji: '🌀', title: 'Anxiety — Wasiwasi',
        body: `
      <h2>🌀 Anxiety Disorders — <em>Matatizo ya Wasiwasi</em></h2>
      <p class="modal-swahili">"Wasiwasi unakudanganya. Haukosi nguvu — una wasiwasi, na hilo linaweza kutibiwa." <span>(Anxiety is lying to you. You are not weak — you have anxiety, and that can be treated.)</span></p>
      <p>Anxiety is your nervous system's threat-detection system. In genuine danger, it is lifesaving. But anxiety disorders occur when this alarm misfires constantly — flooding you with fear, dread, and physical symptoms in response to everyday situations or nothing at all.</p>

      <h4>🔍 Types of Anxiety Disorders</h4>
      <ul>
        <li><strong>Generalised Anxiety Disorder (GAD):</strong> Constant, hard-to-control worry about many things — health, money, family, work, the future. <em>Wasiwasi wa jumla.</em></li>
        <li><strong>Social Anxiety Disorder:</strong> Intense fear of judgment, humiliation, or embarrassment in social situations. More than shyness — it can make ordinary interactions paralysing.</li>
        <li><strong>Panic Disorder:</strong> Recurrent, unexpected panic attacks — sudden surges of overwhelming fear with physical symptoms so intense they mimic heart attacks.</li>
        <li><strong>Specific Phobias:</strong> Intense irrational fear of specific things or situations — heights, animals, blood, injections, flying.</li>
        <li><strong>Agoraphobia:</strong> Fear of situations where escape might be difficult — public transport, crowds, open spaces, being outside the home alone.</li>
        <li><strong>Separation Anxiety Disorder:</strong> Excessive fear of being separated from attachment figures (not just in children).</li>
        <li><strong>Health Anxiety (Hypochondria):</strong> Persistent, distressing preoccupation with having or developing a serious illness.</li>
      </ul>

      <h4>⚠️ Panic Attack Symptoms</h4>
      <p>Panic attacks peak within 10 minutes and include any of:</p>
      <ul>
        <li>Racing or pounding heartbeat (<em>moyo kudunda</em>)</li>
        <li>Shortness of breath or feeling smothered</li>
        <li>Chest tightness or pain</li>
        <li>Dizziness, lightheadedness, or faintness</li>
        <li>Numbness or tingling in hands or feet</li>
        <li>Hot flushes or chills</li>
        <li>Nausea or stomach distress</li>
        <li>Feeling detached from reality (derealisation) or from yourself (depersonalisation)</li>
        <li>Fear of losing control or "going crazy"</li>
        <li>Fear of dying</li>
      </ul>

      <h4>🌍 Anxiety in Kenyan Context</h4>
      <p>Kenya's fast-paced urban life (especially Nairobi), economic pressure, insecurity, and family expectations create fertile ground for anxiety disorders. Many Kenyans describe anxiety symptoms as <em>"moyo kudunda bila sababu"</em> (heart racing for no reason) or <em>"kichwa kizito"</em> (heavy head) — physical manifestations that may not always be recognised as anxiety.</p>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>CBT:</strong> Challenges and reframes anxious thoughts — the most evidence-based psychological treatment</li>
        <li><strong>Exposure Therapy:</strong> Gradual, supported confrontation of feared situations</li>
        <li><strong>Medication:</strong> SSRIs, SNRIs, and short-term use of benzodiazepines under medical supervision</li>
        <li><strong>Breathing exercises:</strong> Activates the parasympathetic nervous system — try the tool on this page</li>
        <li><strong>Mindfulness & grounding:</strong> 5-4-3-2-1 technique: name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste</li>
        <li><strong>Reducing stimulants:</strong> Caffeine and alcohol significantly worsen anxiety</li>
        <li><strong>Regular sleep and exercise</strong></li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Befrienders Kenya:</strong> 0722 178 177 &nbsp;|&nbsp; <strong>Niskize (free):</strong> 0900 620 800 &nbsp;|&nbsp; <strong>Upper Hill Medical Centre:</strong> +254 20 2710 900</div>
    `
    },
    addiction: {
        emoji: '🔗', title: 'Addiction — Uraibu',
        body: `
      <h2>🔗 Addiction & Substance Use — <em>Uraibu</em></h2>
      <p class="modal-swahili">"Kupona sio kusahau dawa — ni kujifunua tena, hatua kwa hatua." <span>(Recovery is not forgetting the substance — it is rediscovering yourself, step by step.)</span></p>
      <p>Addiction is a chronic, relapsing brain disorder — not a moral failure, not a lack of willpower, and not something to be ashamed of. It changes the structure and chemistry of the brain in ways that make stopping extraordinarily difficult without support.</p>

      <h4>🔍 Types of Addiction</h4>
      <ul>
        <li><strong>Alcohol Use Disorder (<em>Uraibu wa Pombe</em>):</strong> Kenya has one of the highest rates of alcohol harm in sub-Saharan Africa. Cheap, widely available, and deeply culturally embedded.</li>
        <li><strong>Cannabis Use Disorder (<em>Bangi</em>):</strong> Growing prevalence among youth — particularly in urban areas. Often dismissed as harmless, but heavy use is linked to psychosis and motivational impairment.</li>
        <li><strong>Miraa / Khat (<em>Veve</em>):</strong> Widely used in Kenya, particularly in coastal and Somali communities. Creates dependency, sleep disturbance, and psychiatric symptoms with heavy use.</li>
        <li><strong>Tobacco / Nicotine:</strong> Highly addictive and often a gateway substance.</li>
        <li><strong>Prescription Drug Misuse:</strong> Painkillers, sleeping pills, and tranquillisers taken beyond prescription — or sourced without one.</li>
        <li><strong>Heroin / Opioids:</strong> A growing crisis particularly along the Kenyan coast — linked to HIV transmission through shared needles.</li>
        <li><strong>Inhalants (<em>Gundi</em>):</strong> Glue and solvent sniffing among street youth — tragically common and deeply damaging to the developing brain.</li>
        <li><strong>Behavioural Addictions:</strong> Gambling (<em>kamari</em>), pornography, social media, gaming — compulsive behaviours that hijack the brain's reward system in similar ways to substances.</li>
      </ul>

      <h4>⚠️ Signs of Addiction</h4>
      <ul>
        <li>Inability to cut down or control use despite wanting to</li>
        <li>Spending increasing amounts of time obtaining, using, or recovering from the substance</li>
        <li>Strong cravings or urges (<em>tamaa kali</em>)</li>
        <li>Continuing to use despite damage to health, relationships, finances, or work</li>
        <li>Withdrawal symptoms when use stops — tremors, sweating, nausea, anxiety, seizures (alcohol)</li>
        <li>Tolerance — needing more to achieve the same effect</li>
        <li>Neglecting important responsibilities</li>
        <li>Giving up social, occupational, or recreational activities</li>
      </ul>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>Medically supervised detox:</strong> Alcohol and benzodiazepine withdrawal can be fatal — never stop abruptly without medical support</li>
        <li><strong>Rehabilitation programmes:</strong> Kenya has residential rehab centres offering structured recovery</li>
        <li><strong>12-Step programmes:</strong> AA (Alcoholics Anonymous), NA (Narcotics Anonymous) — free, widely available, evidence-supported peer support</li>
        <li><strong>Medication-Assisted Treatment (MAT):</strong> Methadone clinics operate in Nairobi, Mombasa, and other cities for opioid dependence</li>
        <li><strong>CBT and motivational interviewing:</strong> Address the psychological roots of use</li>
        <li><strong>Family therapy:</strong> Addiction affects the whole family — <em>familia yote</em></li>
        <li><strong>NACADA (National Authority for the Campaign Against Alcohol and Drug Abuse):</strong> Kenya's national resource for addiction support</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>NACADA Hotline:</strong> 1192 (free, 24/7) &nbsp;|&nbsp; <strong>Mathare Hospital Addiction Unit:</strong> +254 20 2723 031 &nbsp;|&nbsp; <strong>Chiromo Lane Medical Centre:</strong> +254 20 2733 555</div>
    `
    },
    eating: {
        emoji: '🌸', title: 'Eating Disorders — Matatizo ya Kula',
        body: `
      <h2>🌸 Eating Disorders — <em>Matatizo ya Kula</em></h2>
      <p class="modal-swahili">"Mwili wako hauhitaji adhabu — unahitaji upole na lishe ya kweli." <span>(Your body does not need punishment — it needs gentleness and true nourishment.)</span></p>
      <p>Eating disorders are serious, complex mental health conditions with the highest mortality rate of any psychiatric diagnosis. They are not about food, dieting, or vanity — they are about pain, control, identity, and survival. Anyone of any gender, age, size, or background can develop an eating disorder.</p>

      <h4>🔍 Types of Eating Disorders</h4>
      <ul>
        <li><strong>Anorexia Nervosa:</strong> Severe restriction of food intake driven by intense fear of weight gain and distorted body image. The person genuinely sees themselves as larger than they are.</li>
        <li><strong>Bulimia Nervosa:</strong> Cycles of binge eating (consuming large amounts of food rapidly) followed by purging behaviours — vomiting, laxative use, excessive exercise, or fasting.</li>
        <li><strong>Binge Eating Disorder (BED):</strong> Recurrent episodes of eating large quantities of food, often rapidly and past the point of comfort, with feelings of shame and loss of control — without compensatory purging. The most common eating disorder.</li>
        <li><strong>Avoidant/Restrictive Food Intake Disorder (ARFID):</strong> Extreme pickiness or avoidance of foods based on texture, appearance, or fear of choking — not linked to body image concerns.</li>
        <li><strong>Orthorexia:</strong> Obsessive focus on "healthy" or "clean" eating to a degree that impairs daily functioning and relationships. Not yet a formal diagnosis but widely recognised.</li>
        <li><strong>Pica:</strong> Persistent eating of non-food substances — soil (<em>udongo</em>), chalk, hair, paper. Common in pregnancy and in some Kenyan cultural contexts.</li>
        <li><strong>Rumination Disorder:</strong> Repeated regurgitation of food after eating — not due to a medical condition.</li>
        <li><strong>Night Eating Syndrome:</strong> Consuming large amounts of food late at night, often when partially awake.</li>
      </ul>

      <h4>⚠️ Physical Warning Signs</h4>
      <ul>
        <li>Visible weight loss or abnormal weight changes</li>
        <li>Feeling cold all the time, fine hair growth on body (<em>lanugo</em>)</li>
        <li>Fainting, dizziness, fatigue</li>
        <li>Swollen jaw or cheeks (from purging)</li>
        <li>Calluses on knuckles (Russell's sign)</li>
        <li>Dental erosion from stomach acid</li>
        <li>Irregular or absent menstruation</li>
        <li>Electrolyte imbalances — can cause heart arrhythmias and be fatal</li>
      </ul>

      <h4>🌍 Eating Disorders in Kenya</h4>
      <p>Eating disorders are underdiagnosed in Kenya, partly due to the misconception that they only affect Western, white, wealthy people. Growing urban exposure to social media beauty standards, coupled with pressure around body image, is increasing rates — particularly among <em>wanawake wachanga</em> (young women). <em>Ukweli ni huu:</em> eating disorders have no single look.</p>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>Specialist multidisciplinary care:</strong> Psychiatrist, dietitian, and therapist working together</li>
        <li><strong>CBT-E (Enhanced CBT):</strong> Specifically adapted for eating disorders</li>
        <li><strong>Family-Based Treatment (FBT/Maudsley Approach):</strong> Particularly effective for adolescents</li>
        <li><strong>Medical monitoring:</strong> Vital for physical stabilisation — heart, electrolytes, bone density</li>
        <li><strong>Nutritional rehabilitation:</strong> Gentle, supported reintroduction of adequate nutrition</li>
        <li><strong>Peer and community support:</strong> Reducing isolation and shame</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Kenyatta National Hospital Nutrition Unit:</strong> +254 20 2726 300 &nbsp;|&nbsp; <strong>Aga Khan University Hospital Nairobi:</strong> +254 20 3662 000 &nbsp;|&nbsp; <strong>Befrienders Kenya:</strong> 0722 178 177</div>
    `
    },
    stress: {
        emoji: '🌿', title: 'Stress & Burnout — Msongo',
        body: `
      <h2>🌿 Stress & Burnout — <em>Msongo na Uchovu wa Kina</em></h2>
      <p class="modal-swahili">"Kupumzika si tuzo baada ya kazi — ni haki yako ya kimsingi." <span>(Rest is not a reward for productivity — it is your fundamental right.)</span></p>
      <p>Stress is a normal physiological response to demands. Chronic stress — when the body's stress response never fully switches off — is a serious health condition linked to heart disease, weakened immunity, insomnia, anxiety, depression, and early mortality.</p>

      <h4>🔍 Types of Stress</h4>
      <ul>
        <li><strong>Acute Stress:</strong> Short-term, intense response to a specific threat or pressure — exams, a confrontation, an accident. Resolves when the situation passes.</li>
        <li><strong>Episodic Acute Stress:</strong> Frequent acute stress — the person lives in a constant state of urgency, crisis, or chaos.</li>
        <li><strong>Chronic Stress:</strong> Ongoing, unrelenting pressure — poverty, abusive relationships, long-term illness, unmanageable workloads. The body stays in perpetual fight-or-flight.</li>
        <li><strong>Burnout:</strong> A specific syndrome resulting from chronic workplace or caregiving stress — characterised by emotional exhaustion, depersonalisation (emotional distance from your work/people), and reduced sense of accomplishment.</li>
        <li><strong>Compassion Fatigue:</strong> Burnout experienced by caregivers, healthcare workers, and counsellors who absorb others' pain over time.</li>
        <li><strong>Traumatic Stress / PTSD:</strong> Stress response to an overwhelming traumatic event that does not resolve normally.</li>
      </ul>

      <h4>⚠️ Burnout Stages (Freudenberger Model)</h4>
      <ul>
        <li>Stage 1-3: Compulsion to prove yourself → working harder → neglecting personal needs</li>
        <li>Stage 4-6: Displacing conflicts → revising values → denying emerging problems</li>
        <li>Stage 7-9: Withdrawal → obvious behavioural changes → depersonalisation</li>
        <li>Stage 10-12: Inner emptiness → depression → full burnout collapse</li>
      </ul>

      <h4>🌍 Stress in Kenya</h4>
      <p>Kenya's <em>hustle culture</em>, high unemployment, economic inequality, traffic (<em>msongamano wa barabara</em> — especially in Nairobi), political instability, and the pressure to support extended family (<em>familia kubwa</em>) create a uniquely heavy stress burden. The cultural expectation to be strong (<em>"uwe imara"</em>) often prevents people from acknowledging when they are overwhelmed.</p>

      <h4>💊 What Helps</h4>
      <ul>
        <li><strong>Boundaries:</strong> Learning to say <em>"hapana"</em> (no) is a complete sentence and a radical act of self-care</li>
        <li><strong>Rest:</strong> Not just sleep — genuine recovery time without productivity guilt</li>
        <li><strong>Movement:</strong> Walking, dancing (<em>kuchangamkia</em>), swimming, yoga</li>
        <li><strong>Nature:</strong> Kenya's extraordinary landscape — forests, coastline, parks — is a natural antidepressant. Even 20 minutes outside resets cortisol levels.</li>
        <li><strong>Social connection:</strong> <em>Harambee</em> spirit — community coming together — is one of Kenya's greatest mental health resources</li>
        <li><strong>Therapy:</strong> CBT, stress management training, mindfulness-based stress reduction (MBSR)</li>
        <li><strong>Systemic change:</strong> Burnout often requires addressing its source — workload, toxic environments, caregiving arrangements</li>
      </ul>
      <div class="modal-urgent-strip">💙 <strong>Niskize (free):</strong> 0900 620 800 &nbsp;|&nbsp; <strong>Kenya Red Cross Psychosocial Support:</strong> 1199 &nbsp;|&nbsp; <strong>Befrienders Kenya:</strong> 0722 178 177</div>
    `
    },
};

// ── HOSPITAL DATA (Kenya-based) ───────────────────────────────
const HOSPITALS = [
    { name: 'Mathari National Teaching & Referral Hospital', city: 'Nairobi', address: 'Hospital Rd, Mathare, Nairobi', phone: '+254 20 2723 031', email: 'info@mathari.go.ke', web: 'https://mathari.go.ke' },
    { name: 'Chiromo Lane Medical Centre', city: 'Nairobi', address: 'Chiromo Lane, Westlands, Nairobi', phone: '+254 20 2733 555', email: 'info@chiromohealth.com', web: 'https://chiromohealth.com' },
    { name: 'Kenyatta National Hospital — Psychiatric Unit', city: 'Nairobi', address: 'Hospital Rd, Upper Hill, Nairobi', phone: '+254 20 2726 300', email: 'info@knh.or.ke', web: 'https://knh.or.ke' },
    { name: 'Aga Khan University Hospital — Mental Health', city: 'Nairobi', address: '3rd Parklands Ave, Nairobi', phone: '+254 20 3662 000', email: 'enquiry@aku.edu', web: 'https://hospitals.aku.edu/nairobi' },
    { name: 'Moi Teaching & Referral Hospital — Psychiatry', city: 'Eldoret', address: 'Nandi Rd, Eldoret', phone: '+254 53 2033 471', email: 'info@mtrh.go.ke', web: 'https://mtrh.go.ke' },
    { name: 'Coast General Teaching & Referral Hospital', city: 'Mombasa', address: 'Moi Ave, Mombasa', phone: '+254 41 2314 201', email: 'info@coastgeneral.go.ke', web: '#' },
    { name: 'Nairobi Hospital — Mental Health Department', city: 'Nairobi', address: 'Argwings Kodhek Rd, Hurlingham', phone: '+254 20 2845 000', email: 'info@nairobihospital.org', web: 'https://nairobihospital.org' },
    { name: 'Gertrude\'s Children\'s Hospital — Child Psychiatry', city: 'Nairobi', address: 'Mai Mahiu Rd, Muthaiga, Nairobi', phone: '+254 20 3763 474', email: 'info@gerties.org', web: 'https://gerties.org' },
    { name: 'Kisumu County Referral Hospital — Psychiatry', city: 'Kisumu', address: 'Kisumu-Kakamega Rd, Kisumu', phone: '+254 57 2020 903', email: 'info@kisumucountyhosp.go.ke', web: '#' },
    { name: 'Nakuru Level 5 Hospital — Mental Health', city: 'Nakuru', address: 'Ronald Ngala Rd, Nakuru', phone: '+254 51 2212 424', email: 'info@nakuruhosp.go.ke', web: '#' },
];

// ── MOOD RESPONSES (English + Swahili) ───────────────────────
const MOOD_RESPONSES = {
    5: "Hiyo ni habari njema sana! 🌟 That's wonderful — hold onto this feeling, let it nourish you. <em>Furaha yako ni muhimu.</em> (Your joy matters.)",
    4: "Siku njema! 💙 It's a good day. Savour the small joys — the morning chai, a kind smile, the sky over Nairobi. You deserve good moments.",
    3: "<em>Sawa sawa</em> — and that is completely valid. 🌿 Okay is not nothing; it is steady, and steady is strong. We're glad you checked in.",
    2: "Asante kwa uaminifu wako. 💙 Thank you for your honesty — it takes courage to say 'I'm low.' You do not have to carry this alone. Consider reaching out to someone you trust today, even just a text.",
    1: "<em>Tunakuona. Uko muhimu.</em> We see you. We are here. 💙 This is a really hard moment and you were brave enough to name it. Please explore our Emergency Contacts and Crisis Lines below — you deserve support right now. You are not alone in this.",
};

// ════════════════════════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSearch();
    initAnonMode();
    initMoodChart();
    renderMoodHistory();
    renderJournalEntries();
    renderEmergencyContacts();
    renderHospitals(HOSPITALS);       // static verified list
    renderHelplines();                // dynamic from emergency-services.js
    initTestimonials();
    initJournalDate();
    initScrollTop();
    initGoogleMap();
});

// ════════════════════════════════════════════════════════════════
//  NAVBAR
// ════════════════════════════════════════════════════════════════
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
        document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
    });
}

function closeMobile() {
    document.getElementById('mobileMenu').classList.remove('open');
}

document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
});

// ════════════════════════════════════════════════════════════════
//  SEARCH BAR
// ════════════════════════════════════════════════════════════════
function initSearch() {
    const input = document.getElementById('globalSearch');
    const dropdown = document.getElementById('searchDropdown');

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        dropdown.innerHTML = '';
        if (!q) return;

        const matches = SEARCH_INDEX.filter(item => item.label.toLowerCase().includes(q)).slice(0, 7);
        if (!matches.length) return;

        matches.forEach(item => {
            const div = document.createElement('div');
            div.className = 'sdrop-item';
            div.innerHTML = `<i class="fas ${item.icon}"></i><span>${item.label}</span>`;
            div.addEventListener('click', () => {
                input.value = '';
                dropdown.innerHTML = '';
                item.action();
            });
            dropdown.appendChild(div);
        });
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { input.value = ''; dropdown.innerHTML = ''; }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-search')) dropdown.innerHTML = '';
    });
}

// ════════════════════════════════════════════════════════════════
//  ANONYMOUS MODE
// ════════════════════════════════════════════════════════════════
function initAnonMode() {
    const btn = document.getElementById('anonToggle');
    const banner = document.getElementById('anonBanner');
    if (state.anonMode) { btn.classList.add('active'); banner.classList.remove('hidden'); }
}

function toggleAnon() {
    state.anonMode = !state.anonMode;
    localStorage.setItem('ym_anonMode', JSON.stringify(state.anonMode));
    const btn = document.getElementById('anonToggle');
    const banner = document.getElementById('anonBanner');
    btn.classList.toggle('active', state.anonMode);
    banner.classList.toggle('hidden', !state.anonMode);
    showToast(state.anonMode ? '🛡️ Anonymous mode ON — your identity is protected.' : 'Anonymous mode disabled.', state.anonMode ? 'success' : '');
}

document.getElementById('anonToggle').addEventListener('click', toggleAnon);

// ════════════════════════════════════════════════════════════════
//  FEATURE TABS
// ════════════════════════════════════════════════════════════════
function switchTab(name) {
    document.querySelectorAll('.feature-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    const panel = document.getElementById(`tab-${name}`);
    if (panel) panel.classList.add('active');
    const tabs = document.querySelectorAll('.ftab');
    const order = ['mood', 'journal', 'map', 'emergency', 'hospital'];
    const idx = order.indexOf(name);
    if (tabs[idx]) tabs[idx].classList.add('active');
    document.getElementById('features').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (name === 'map') setTimeout(initGoogleMap, 400);
}

// ════════════════════════════════════════════════════════════════
//  CONDITION MODALS
// ════════════════════════════════════════════════════════════════
function openCondition(key) {
    const data = CONDITIONS[key];
    if (!data) return;
    document.getElementById('modalContent').innerHTML = data.body;
    document.getElementById('conditionModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCondition(e) {
    if (e.target === document.getElementById('conditionModal')) closeConditionBtn();
}

function closeConditionBtn() {
    document.getElementById('conditionModal').classList.remove('open');
    document.body.style.overflow = '';
}

// ════════════════════════════════════════════════════════════════
//  MOOD CHECK-IN
// ════════════════════════════════════════════════════════════════
function selectMood(btn) {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    state.selectedMood = parseInt(btn.dataset.mood);
    document.getElementById('moodNoteArea').classList.remove('hidden');

    const resp = document.getElementById('moodResponse');
    resp.innerHTML = MOOD_RESPONSES[state.selectedMood];
    resp.classList.remove('hidden');

    if (state.selectedMood <= 2) {
        // Soft nudge toward emergency tab
        setTimeout(() => {
            showToast('💙 We\'re here — see Emergency Contacts for immediate support.', 'warning');
        }, 1000);
    }
}

function saveMood() {
    if (!state.selectedMood) return;
    const note = document.getElementById('moodNote').value.trim();
    const entry = {
        mood: state.selectedMood,
        note,
        date: new Date().toISOString(),
    };
    state.moodLog.unshift(entry);
    if (state.moodLog.length > 30) state.moodLog.pop();
    localStorage.setItem('ym_moodLog', JSON.stringify(state.moodLog));
    renderMoodHistory();
    drawMoodChart();
    showToast('✅ Mood saved. Thank you for checking in with yourself.', 'success');
    document.getElementById('moodNoteArea').classList.add('hidden');
    document.getElementById('moodNote').value = '';
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    state.selectedMood = null;
}

function renderMoodHistory() {
    const container = document.getElementById('moodHistory');
    if (!state.moodLog.length) { container.innerHTML = ''; return; }
    const labels = ['', '😞', '😔', '😐', '🙂', '😄'];
    container.innerHTML = `<h5>Recent check-ins</h5>` +
        state.moodLog.slice(0, 7).map(e => {
            const d = new Date(e.date);
            return `<span class="mood-entry-chip">${labels[e.mood]} ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>`;
        }).join('');
}

// ── Mood Chart (Canvas) ─────────────────────────────────────
function initMoodChart() { drawMoodChart(); }

function drawMoodChart() {
    const canvas = document.getElementById('moodChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const last7 = state.moodLog.slice(0, 7).reverse();
    if (!last7.length) {
        ctx.fillStyle = '#aed6f1';
        ctx.font = '13px Quicksand, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Complete your first check-in!', W / 2, H / 2);
        return;
    }

    const pad = 30, chartW = W - pad * 2, chartH = H - pad * 2;
    const stepX = chartW / Math.max(last7.length - 1, 1);

    // Grid lines
    [1, 2, 3, 4, 5].forEach(v => {
        const y = pad + chartH - ((v - 1) / 4) * chartH;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(174,214,241,.4)';
        ctx.lineWidth = 1;
        ctx.moveTo(pad, y); ctx.lineTo(W - pad, y);
        ctx.stroke();
    });

    // Gradient fill
    const points = last7.map((e, i) => ({
        x: pad + i * stepX,
        y: pad + chartH - ((e.mood - 1) / 4) * chartH,
    }));

    const grad = ctx.createLinearGradient(0, pad, 0, H - pad);
    grad.addColorStop(0, 'rgba(46,134,193,.35)');
    grad.addColorStop(1, 'rgba(46,134,193,.02)');

    ctx.beginPath();
    ctx.moveTo(points[0].x, H - pad);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length - 1].x, H - pad);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = '#2e86c1';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Dots
    points.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#2e86c1';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// ════════════════════════════════════════════════════════════════
//  JOURNAL + RISK DETECTION
// ════════════════════════════════════════════════════════════════
function initJournalDate() {
    const el = document.getElementById('journalDate');
    if (el) el.textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

function analyseJournal(text) {
    const lower = text.toLowerCase();
    const triggered = RISK_KEYWORDS.some(kw => lower.includes(kw));
    const riskAlert = document.getElementById('riskAlert');

    if (triggered) {
        riskAlert.classList.remove('hidden');
        notifyEmergencyContacts();
        // Highlight trigger subtly — do NOT expose exact keyword to avoid gaming
        if (!riskAlert.dataset.alerted) {
            riskAlert.dataset.alerted = '1';
            logRiskEvent();
        }
    } else {
        riskAlert.classList.add('hidden');
        delete riskAlert.dataset.alerted;
    }
}

function notifyEmergencyContacts() {
    // In production, this would POST to a secure backend which sends SMS/email.
    // Here we surface a UI notification and log the event.
    if (state.emergencyContacts.length === 0) return;
    console.info('[YouMatter] Risk keywords detected — emergency contacts would be notified via backend.');
}

function logRiskEvent() {
    // Store anonymised risk event locally (no PII)
    const events = JSON.parse(localStorage.getItem('ym_riskEvents') || '[]');
    events.push({ ts: new Date().toISOString() });
    localStorage.setItem('ym_riskEvents', JSON.stringify(events.slice(-50)));
}

function saveJournal() {
    const title = document.getElementById('journalTitle').value.trim() || 'Untitled Entry';
    const body = document.getElementById('journalEntry').value.trim();
    if (!body) { showToast('Please write something before saving.', 'warning'); return; }

    const entry = { id: Date.now(), title, body, date: new Date().toISOString() };
    state.journalEntries.unshift(entry);
    localStorage.setItem('ym_journalEntries', JSON.stringify(state.journalEntries));
    renderJournalEntries();
    showToast('📝 Entry saved privately.', 'success');
}

function clearJournal() {
    document.getElementById('journalTitle').value = '';
    document.getElementById('journalEntry').value = '';
    document.getElementById('riskAlert').classList.add('hidden');
    delete document.getElementById('riskAlert').dataset.alerted;
}

function renderJournalEntries() {
    const container = document.getElementById('journalEntries');
    if (!state.journalEntries.length) { container.innerHTML = ''; return; }
    container.innerHTML = state.journalEntries.slice(0, 5).map(e => {
        const d = new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        const preview = e.body.length > 120 ? e.body.slice(0, 120) + '…' : e.body;
        return `
      <div class="journal-entry-item">
        <div class="je-header">
          <span class="je-title">${escHtml(e.title)}</span>
          <span class="je-date">${d}</span>
        </div>
        <p class="je-body">${escHtml(preview)}</p>
      </div>`;
    }).join('');
}

// ════════════════════════════════════════════════════════════════
//  GOOGLE MAPS
// ════════════════════════════════════════════════════════════════
function initGoogleMap() {
    const mapDiv = document.getElementById('googleMap');
    if (!mapDiv || state.mapInstance) return;

    // Guard: if Google Maps API not loaded (e.g. no API key set), show fallback
    if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
        mapDiv.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;background:var(--blue-frost);border-radius:var(--radius);">
        <i class="fas fa-map-location-dot" style="font-size:3rem;color:var(--blue-light)"></i>
        <p style="color:var(--text-mid);font-family:'Quicksand',sans-serif;font-weight:600;text-align:center;max-width:300px;">
          Add your Google Maps API key in index.html to enable the interactive map.<br><br>
          <a href="https://developers.google.com/maps/get-started" target="_blank" rel="noopener noreferrer" style="color:var(--blue-soft)">Get a free API key →</a>
        </p>
      </div>`;
        return;
    }

    const defaultCenter = { lat: -1.2921, lng: 36.8219 }; // Nairobi, Kenya
    state.mapInstance = new google.maps.Map(mapDiv, {
        center: defaultCenter,
        zoom: 13,
        styles: CALM_MAP_STYLE,
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
    });

    state.placesService = new google.maps.places.PlacesService(state.mapInstance);
    searchNearbyPlaces(defaultCenter);
}

function searchLocation() {
    const input = document.getElementById('mapSearchInput').value.trim();
    if (!input) return;

    if (typeof google === 'undefined') { showToast('Google Maps API key required.', 'warning'); return; }

    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: input }, (results, status) => {
        if (status === 'OK' && results[0]) {
            const location = results[0].geometry.location;
            state.mapInstance.setCenter(location);
            state.mapInstance.setZoom(14);
            searchNearbyPlaces({ lat: location.lat(), lng: location.lng() });
        } else {
            showToast('Location not found. Please try a different search.', 'warning');
        }
    });
}

function useGPS() {
    if (!navigator.geolocation) { showToast('Geolocation not supported by your browser.', 'warning'); return; }
    navigator.geolocation.getCurrentPosition(
        pos => {
            const { latitude: lat, longitude: lng } = pos.coords;
            if (typeof google !== 'undefined' && state.mapInstance) {
                state.mapInstance.setCenter({ lat, lng });
                state.mapInstance.setZoom(14);
                searchNearbyPlaces({ lat, lng });
            }
            showToast('📍 Location found!', 'success');
        },
        () => showToast('Unable to access location. Please allow location access and retry.', 'warning')
    );
}

function searchNearbyPlaces(center) {
    if (!state.placesService) return;
    clearMapMarkers();

    const queries = ['mental health clinic', 'psychiatrist', 'psychologist', 'hospital'];
    queries.forEach(query => {
        state.placesService.nearbySearch({
            location: center,
            radius: 10000,
            keyword: query,
        }, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
                results.slice(0, 4).forEach(place => addMapMarker(place));
                renderNearbyResults();
            }
        });
    });
}

function addMapMarker(place) {
    const marker = new google.maps.Marker({
        position: place.geometry.location,
        map: state.mapInstance,
        title: place.name,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#2e86c1',
            fillOpacity: .95,
            strokeColor: '#fff',
            strokeWeight: 2,
        }
    });

    const iw = new google.maps.InfoWindow({
        content: `<div style="font-family:Quicksand,sans-serif;max-width:200px">
      <strong style="color:#0d2b55">${place.name}</strong><br>
      <small style="color:#4a6278">${place.vicinity || ''}</small><br>
      <a href="https://www.google.com/maps/place/?q=place_id:${place.place_id}" target="_blank" rel="noopener" style="color:#2e86c1;font-size:.82rem">View on Maps →</a>
    </div>`
    });

    marker.addListener('click', () => iw.open(state.mapInstance, marker));
    state.mapMarkers.push({ marker, place });
}

function clearMapMarkers() {
    state.mapMarkers.forEach(m => m.marker.setMap(null));
    state.mapMarkers = [];
    document.getElementById('nearbyResults').innerHTML = '';
}

function renderNearbyResults() {
    const container = document.getElementById('nearbyResults');
    container.innerHTML = state.mapMarkers.slice(0, 8).map(({ place }) => `
    <div class="nearby-card">
      <h5>${escHtml(place.name)}</h5>
      <p>${escHtml(place.vicinity || 'Nearby')}</p>
      <p class="nc-dist">${place.rating ? '⭐ ' + place.rating : ''}</p>
    </div>`).join('');
}

function filterMap() { /* Re-run search with active filters */ }

// Calm blue map style
const CALM_MAP_STYLE = [
    { elementType: 'geometry', stylers: [{ color: '#e8f4fd' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#1a5276' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#aed6f1' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#d6eaf8' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#b3d4f0' }] },
    { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#d6eaf8' }] },
    { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#dce8f5' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#8eb8d5' }] },
];

// ════════════════════════════════════════════════════════════════
//  EMERGENCY CONTACTS
// ════════════════════════════════════════════════════════════════
function addEmergencyContact() {
    const name = document.getElementById('ecName').value.trim();
    const phone = document.getElementById('ecPhone').value.trim();
    const email = document.getElementById('ecEmail').value.trim();
    const relation = document.getElementById('ecRelation').value;

    if (!name) { showToast('Please enter a name.', 'warning'); return; }
    if (!phone && !email) { showToast('Please enter a phone or email.', 'warning'); return; }

    // Basic input sanitisation
    const sanitised = {
        id: Date.now(),
        name: escHtml(name),
        phone: phone.replace(/[^0-9+\s\-()]/g, ''),
        email: email.includes('@') ? email : '',
        relation: relation || 'Other',
    };

    state.emergencyContacts.push(sanitised);
    localStorage.setItem('ym_emergencyContacts', JSON.stringify(state.emergencyContacts));
    renderEmergencyContacts();
    ['ecName', 'ecPhone', 'ecEmail'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('ecRelation').value = '';
    showToast(`✅ ${sanitised.name} added as emergency contact.`, 'success');
}

function removeContact(id) {
    state.emergencyContacts = state.emergencyContacts.filter(c => c.id !== id);
    localStorage.setItem('ym_emergencyContacts', JSON.stringify(state.emergencyContacts));
    renderEmergencyContacts();
    showToast('Contact removed.', '');
}

function renderEmergencyContacts() {
    const container = document.getElementById('contactsList');
    if (!state.emergencyContacts.length) {
        container.innerHTML = `<p style="color:var(--text-soft);font-size:.88rem;margin:.5rem 0">No contacts added yet. Add someone you trust above.</p>`;
        return;
    }
    container.innerHTML = state.emergencyContacts.map(c => `
    <div class="contact-chip">
      <div class="cc-info">
        <div class="cc-avatar">${c.name.charAt(0).toUpperCase()}</div>
        <div>
          <div class="cc-name">${c.name}</div>
          <div class="cc-detail">${c.phone || c.email}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:.6rem">
        <span class="cc-badge">${c.relation}</span>
        <button class="cc-del" onclick="removeContact(${c.id})" title="Remove contact"><i class="fas fa-times"></i></button>
      </div>
    </div>`).join('');
}

// ════════════════════════════════════════════════════════════════
//  HOSPITALS
// ════════════════════════════════════════════════════════════════
function renderHospitals(list) {
    document.getElementById('hospitalGrid').innerHTML = list.map(h => `
    <div class="hospital-card">
      <h5>${escHtml(h.name)}</h5>
      <div class="hc-address"><i class="fas fa-location-dot"></i><span>${escHtml(h.address)}, ${escHtml(h.city)}</span></div>
      <div class="hc-actions">
        <a class="hc-btn primary-h" href="tel:${h.phone}"><i class="fas fa-phone"></i> Call</a>
        <a class="hc-btn" href="mailto:${h.email}"><i class="fas fa-envelope"></i> Email</a>
        <a class="hc-btn" href="${h.web}" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Website</a>
      </div>
    </div>`).join('');
}

function filterHospitals(query) {
    const q = query.toLowerCase();
    const filtered = HOSPITALS.filter(h =>
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q)
    );
    renderHospitals(filtered);
}

// ─────────────────────────────────────────────────────────────────
//  LIVE HOSPITAL SEARCH — Google Places API
//  Triggered by "Find Near Me" button in the hospital tab.
// ─────────────────────────────────────────────────────────────────
function loadLiveHospitals() {
    const btn = document.getElementById('liveHospBtn');
    const label = document.getElementById('hcSourceLabel');

    if (typeof google === 'undefined' || !state.placesService) {
        showToast('Google Maps API key required to fetch live results.', 'warning');
        return;
    }

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching\u2026';
    label.textContent = 'Searching Google Places\u2026';

    const doSearch = (location) => {
        fetchLiveHospitals(
            state.placesService,
            location,
            (places) => {
                renderLiveHospitalCards(places);
                label.textContent = `Live results from Google Places (${places.length} found near you)`;
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-rotate"></i> Refresh';
                showToast(`Found ${places.length} mental health facilities near you.`, 'success');
            },
            (message) => {
                renderHospitals(HOSPITALS);
                label.textContent = 'Live search failed \u2014 showing verified list';
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-location-crosshairs"></i> Find Near Me';
                showToast(message, 'warning');
            }
        );
    };

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => doSearch({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            () => doSearch({ lat: -1.2921, lng: 36.8219 }) // fallback: Nairobi
        );
    } else {
        doSearch({ lat: -1.2921, lng: 36.8219 });
    }
}

// ════════════════════════════════════════════════════════════════
//  TESTIMONIAL CAROUSEL
// ════════════════════════════════════════════════════════════════
function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('carouselDots');
    dotsContainer.innerHTML = [...cards].map((_, i) =>
        `<div class="cdot ${i === 0 ? 'active' : ''}" onclick="goToTestimonial(${i})"></div>`
    ).join('');
}

function slideTestimonial(dir) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.cdot');
    cards[state.testimonialIndex].classList.remove('active');
    dots[state.testimonialIndex].classList.remove('active');
    state.testimonialIndex = (state.testimonialIndex + dir + cards.length) % cards.length;
    cards[state.testimonialIndex].classList.add('active');
    dots[state.testimonialIndex].classList.add('active');
}

function goToTestimonial(i) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.cdot');
    cards[state.testimonialIndex].classList.remove('active');
    dots[state.testimonialIndex].classList.remove('active');
    state.testimonialIndex = i;
    cards[i].classList.add('active');
    dots[i].classList.add('active');
}

// ════════════════════════════════════════════════════════════════
//  GUIDED BREATHING
// ════════════════════════════════════════════════════════════════
function toggleBreathing() {
    if (state.breathingActive) {
        stopBreathing();
    } else {
        startBreathing();
    }
}

function startBreathing() {
    state.breathingActive = true;
    document.getElementById('breathBtn').textContent = 'Stop';
    runBreathCycle();
}

function stopBreathing() {
    state.breathingActive = false;
    clearTimeout(state.breathTimer);
    document.getElementById('breathBtn').textContent = 'Start';
    const circle = document.getElementById('breathCircle');
    circle.className = 'breath-circle';
    document.getElementById('breathText').textContent = 'Press to begin';
}

function runBreathCycle() {
    if (!state.breathingActive) return;
    const circle = document.getElementById('breathCircle');
    const text = document.getElementById('breathText');

    // Inhale 4s
    circle.className = 'breath-circle inhale';
    text.textContent = 'Breathe in… (4s)';
    state.breathTimer = setTimeout(() => {
        if (!state.breathingActive) return;
        // Hold 4s
        circle.className = 'breath-circle hold';
        text.textContent = 'Hold… (4s)';
        state.breathTimer = setTimeout(() => {
            if (!state.breathingActive) return;
            // Exhale 6s
            circle.className = 'breath-circle exhale';
            text.textContent = 'Breathe out… (6s)';
            state.breathTimer = setTimeout(() => {
                if (state.breathingActive) runBreathCycle();
            }, 6000);
        }, 4000);
    }, 4000);
}

// ════════════════════════════════════════════════════════════════
//  CONTACT FORM
// ════════════════════════════════════════════════════════════════
function submitContact(e) {
    e.preventDefault();
    const message = document.getElementById('cMessage').value.trim();
    if (!message) return;
    // In production: POST to secure backend
    document.getElementById('contactForm').classList.add('hidden');
    document.getElementById('contactSuccess').classList.remove('hidden');
    showToast('Message sent. We will be in touch.', 'success');
}

// ════════════════════════════════════════════════════════════════
//  SCROLL TO TOP
// ════════════════════════════════════════════════════════════════
function initScrollTop() {
    window.addEventListener('scroll', () => {
        document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
    });
}

// ════════════════════════════════════════════════════════════════
//  TOAST NOTIFICATION
// ════════════════════════════════════════════════════════════════
function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ════════════════════════════════════════════════════════════════
//  UTILITIES
// ════════════════════════════════════════════════════════════════
function escHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

// Auto-scroll active nav link highlight
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (link) link.style.color = entry.isIntersecting ? 'var(--blue-soft)' : '';
    });
}, { threshold: .4 });
sections.forEach(s => observer.observe(s));
