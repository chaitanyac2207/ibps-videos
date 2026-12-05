"""Generates src/IBPSVideo2/script.json (22 scenes covering 2A + 2B + 2C, strictly > 50 mins).

Beginner-first pedagogy:
- Every scene opens with a calm "What is What?" concept foundation before showing shortcuts.
- Every single step, rule, table group, example, Pause & Try, and Trap has its own fine-grained cue
  so nothing crowds or appears on screen prematurely.
- Natural spoken Telugu + English mix (NO complex textbook Telugu).
- ALL numerical values & math symbols in 'tts' written in English words only (ZERO Telugu number words).
- ALL numerical values in 'sub' written in clean numeric digits (25, 34, 289, 12.5%).
- Pause-and-Try lines use 10.5s pauses + SFX cues (NO BGM).
"""
import json
import os
import re

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "IBPSVideo2", "script.json")

TEAL = "#0D9488"
GOLD = "#D97706"


def L(sub, tts, cue, pause=1.05, sfx=None):
    obj = {"sub": sub, "tts": tts, "cue": cue, "pause": pause}
    if sfx:
        obj["sfx"] = sfx
    return obj


SCENES = [
    # ------------------------------------------------------------------
    # SCENE 1: OPENING, 34s REALITY & 4-STEP LEARNING SYSTEM
    # ------------------------------------------------------------------
    {
        "id": "v2_01_opening",
        "title": "Calculation Speed: The Memory Base (2A)",
        "category": "MODULE 2A • WELCOME & PROMISE",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.8,
        "lines": [
            L(
                "Welcome back everyone! ఒక ప్రశాంతమైన slow breath తీసుకోండి. Last video లో IBPS PO exam structure మొత్తం చూసాం — ఇవాళ అసలు practical maths work start చేస్తున్నాం.",
                "Welcome back everyone. ఒక slow breath తీసుకోండి. Last video లో exam pattern మొత్తం చూసాం. ఇవాళ అసలు calculation foundation start చేస్తున్నాం.",
                "intro_1", 1.2, "piano_note"
            ),
            L(
                "ఈ complete masterclass లో 3 clear parts ఉంటాయి: Part 2A (Memory Base), Part 2B (Fast Methods), ఇంకా Part 2C (Fast Squares, Estimation & Traps).",
                "ఈ complete video లో three clear parts ఉంటాయి. Part two A, memory base — tables, squares, cubes, roots, అండ్ fractions. Part two B, fast mental methods. ఇంకా part two C, speed squares, cross multiply, estimation, అండ్ ten exam traps.",
                "intro_2", 1.3, "click"
            ),
            L(
                "మొదట అసలు speed ఎందుకు ముఖ్యం? Bank Prelims లో మొత్తం 20 minutes లో 35 maths questions ఉంటాయి — అంటే ఒక్కో question కి మన దగ్గర కేవలం 34 seconds మాత్రమే! ఇందులోనే reading, thinking & marking అన్నీ రావాలి.",
                "ముందు అసలు calculation speed ఎందుకు crucial చూద్దాం. Prelims maths లో total twenty minutes లో thirty-five questions solve చేయాలి. అంటే average గా ఒక్క question కి కేవలం thirty-four seconds మాత్రమే. ఆ thirty-four seconds లోనే question చదవాలి, ఆలోచించాలి, solve చేసి option tick చేయాలి.",
                "stopwatch", 1.4, "pop"
            ),
            L(
                "Normal student 17² వస్తే 17 × 17 అని paper పై multiply చేస్తూ 8–10 seconds waste చేస్తాడు — కానీ exam pressure లో చిన్న carry miss అయినా answer పోతుంది, పైగా time tension పెరుగుతుంది.",
                "Normal beginner student seventeen squared వస్తే, paper పై seventeen times seventeen అని multiply చేస్తూ eight to ten seconds waste చేస్తాడు. పైగా exam hall pressure లో చిన్న carry miss అయినా answer wrong అవుతుంది, confidence తగ్గుతుంది.",
                "ex_slow", 1.3, "click"
            ),
            L(
                "అదే fast student కి 17² = 289 అని ఆలోచించకుండానే half second లో గుర్తుకొస్తుంది! ఇదే Memory + Method + Practice secret.",
                "కానీ fast topper కి seventeen squared equals two hundred eighty-nine అని half second లో వెంటనే గుర్తుకొస్తుంది. మీ brain కి ఆ ready-made table set అయిపోతే ప్రతి sum లో eight seconds మిగులుతాయి.",
                "ex_fast", 1.4, "chime"
            ),
            L(
                "అందుకే మీరు ఏ beginner అయినా panic అవ్వకుండా, ప్రతి topic ని మనం 4 patient steps లో వెళ్తాం. Step 1 — LEARN IT (ముందు అసలు 'What is What' అర్థం చేసుకోండి).",
                "మీరు beginner అయినా అస్సలు భయపడకండి. ప్రతి topic ని మనం four patient steps లో నేర్చుకుంటాం. Step one, learn it. ముందు concept అంటే ఏంటో clear గా తెలుసుకుందాం.",
                "p_1", 1.1, "click"
            ),
            L(
                "Step 2 — WHY IT WORKS (ఆ shortcut వెనుక ఉన్న logic ఇంకా picture చూడండి — అప్పుడే exam tension లో కూడా మర్చిపోరు).",
                "Step two, why it works. Shortcut వెనుక ఉన్న simple reason అండ్ proof చూడడం వల్ల exam hall లో అస్సలు మర్చిపోరు.",
                "p_2", 1.1, "click"
            ),
            L(
                "Step 3 — 15s PAUSE & TRY (మీ notebook లో మీరే స్వయంగా solve చేయండి). Step 4 — REAL EXAM LINK (Prelims & Mains లో ఎక్కడ వస్తుందో చూడండి).",
                "Step three, pause and try, మీ notebook లో మీరే solve చెయ్యాలి. Step four, real exam link, ఆ method actual exam questions లో ఎలా వాడాలో చూస్తాం.",
                "p_3", 1.1, "click"
            ),
            L(
                "మీ notebook అండ్ pen సిద్ధంగా పెట్టుకోండి — Step by Step నిదానంగా start చేద్దాం!",
                "మీ notebook ఇంకా pen సిద్ధంగా పెట్టుకోండి. Let us begin step by step.",
                "p_4", 1.3, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 2: BODMAS RULE & ORDER OF OPERATIONS
    # ------------------------------------------------------------------
    {
        "id": "v2_02_bodmas",
        "title": "BODMAS Rule: What Order Comes First & Why",
        "category": "MODULE 2A • FUNDAMENTAL ORDER",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "మొదట beginner foundation: ఒకే equation లో +, −, ×, ÷, ఇంకా brackets అన్నీ కలిపి ఉంటే ఏ పని ముందు చేయాలి?",
                "ముందు ఒక basic doubt clear చేద్దాం. ఒకే sum లో plus, minus, multiply, divide, అండ్ brackets అన్నీ ఉంటే ఏది ముందు చేయాలి?",
                "what_op", 1.1
            ),
            L(
                "ఇలా ఎవరికి తోచిన ఆర్డర్ లో వాళ్ళు చేస్తే ఒక్కోరికి ఒక్కో answer వస్తుంది! అందుకే ప్రపంచం మొత్తం ఒకటే common order rule follow అవుతుంది — దాని పేరే BODMAS.",
                "అందరూ ఒకే answer రావడానికి world మొత్తం ఒకటే strict order rule వాడుతుంది. దాని పేరే B O D M A S.",
                "what_op", 1.2, "click"
            ),
            L(
                "B అంటే Brackets, O అంటే Orders (అంటే powers, squares, roots మరియు 'of'). తర్వాత Division అండ్ Multiplication, చివరలోనే Addition అండ్ Subtraction!",
                "B అంటే Brackets. O అంటే Orders, అంటే powers, roots, ఇంకా word 'of'. ఆ తర్వాత Division అండ్ Multiplication. చివరలోనే Addition అండ్ Subtraction.",
                "ladder", 1.4, "pop"
            ),
            L(
                "అన్నిటికంటే ముఖ్యమైన rule: Division & Multiplication కి equal power ఉంటుంది — కాబట్టి ఎప్పుడూ Left నుండి Right చేయండి! Addition & Subtraction కూడా Left నుండి Right నే!",
                "ముఖ్యమైన rule: Division ఇంకా Multiplication equal partners, కాబట్టి ఎప్పుడూ left నుండి right కి చేయండి. Addition ఇంకా Subtraction కూడా left to right నే.",
                "equal_rule", 1.3, "click"
            ),
            L(
                "ఎందుకు Multiply ముందు చేయాలి? ఎందుకంటే 8 × 3 అంటే 8 ని 3 సార్లు add చేయడం — repeated addition కాబట్టి అది + కంటే strong operation.",
                "ఇంతకీ multiply ఎందుకు ముందు వస్తుంది? ఎందుకంటే multiplication అంటే repeated addition కాబట్టి అది ordinary addition కంటే stronger.",
                "equal_rule", 1.2
            ),
            L(
                "ఇప్పుడు board పై Example 1 ఒక్కటే step by step trace చేద్దాం: 12 + 8 × 3 − 6 ÷ 2 = ?",
                "ఇప్పుడు Example one ఒక్కటే screen పై trace చేద్దాం: twelve plus eight times three minus six divided by two.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 — ముందు Multiplication అండ్ Division మాత్రమే చేయండి: 8 × 3 = 24, ఇంకా 6 ÷ 2 = 3. ఇప్పుడు మన expression చాలా clean గా 12 + 24 − 3 అవుతుంది.",
                "Step one, multiply అండ్ divide ముందు చేయండి. Eight times three equals twenty-four. Six divided by two equals three. సో ఇప్పుడు మన equation చాలా clean గా twelve plus twenty-four minus three గా మారిపోయింది.",
                "ex1_s1", 1.4, "click"
            ),
            L(
                "Step 2 — Left నుండి Right Addition & Subtraction: ముందు 12 + 24 = 36 -> తర్వాత 36 − 3 = 33 ✓! ఒక్క confusion లేకుండా answer వచ్చింది.",
                "Step two, left నుండి right solve చేస్తే twelve plus twenty-four thirty-six, minus three equals thirty-three.",
                "ex1_ans", 1.4, "chime"
            ),
            L(
                "ఇప్పుడు Beginners పడిపోయే Famous Trap చూద్దాం: 72 ÷ 9 × 4 = ? ఎక్కడా bracket లేదు, కేవలం ÷ అండ్ × మాత్రమే ఉన్నాయి!",
                "ఇప్పుడు చాలా మంది students marks పోగొట్టుకునే famous BODMAS trap చూద్దాం: seventy-two divided by nine times four. ఎక్కడా brackets లేవు.",
                "trap_q", 1.2, "pop"
            ),
            L(
                "చాలా మంది 'D-M' అనే అక్షరాల order చూసి ముందు 9 × 4 = 36 చేస్తారు, ఆ తర్వాత 72 ÷ 36 = 2 అని option పెడతారు — ఇది complete WRONG ❌!",
                "చాలా మంది D M letter order చూసి ముందు nine times four thirty-six చేస్తారు, ఆ తర్వాత seventy-two divided by thirty-six equals two అని wrong answer రాస్తారు.",
                "trap_wrong", 1.4, "impact"
            ),
            L(
                "Right Way — ÷ మరియు × equal partners కాబట్టి strictly Left నుండి Right వెళ్ళాలి: ముందు 72 ÷ 9 = 8, తర్వాత 8 × 4 = 32 ✓! ఈ difference వల్లే −0.25 బదులు +1.00 mark వస్తుంది.",
                "Right rule: division ఇంకా multiplication equal partners కాబట్టి strictly left నుండి right వెళ్ళండి. Seventy-two divided by nine equals eight, times four equals thirty-two. ఇదే correct answer.",
                "trap_right", 1.5, "chime"
            ),
            L(
                "15-second PAUSE & TRY! మీ notebook లో solve చేయండి: Q1) 40 − (12 + 8) ÷ 4,   Q2) 5² + 4³ − 3².",
                "Pause and try. Question one: forty minus bracket twelve plus eight, divided by four. Question two: five squared plus four cubed minus three squared.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1 check: ముందు Bracket 12 + 8 = 20 -> తర్వాత ÷ 20 ÷ 4 = 5 -> చివరలో 40 − 5 = 35 ✓!",
                "Answer one trace: bracket లో twelve plus eight twenty, divided by four five, forty minus five equals thirty-five.",
                "ans_q1", 1.2, "chime"
            ),
            L(
                "Answer 2 check: Orders ముందు — 5² = 25, 4³ = 64, 3² = 9 -> 25 + 64 − 9 = 89 − 9 = 80 ✓!",
                "Answer two trace: twenty-five plus sixty-four minus nine equals eighty.",
                "ans_q2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 3: DIVISIBILITY RULES & ALL 25 PRIMES (1-100)
    # ------------------------------------------------------------------
    {
        "id": "v2_03_divisibility_primes",
        "title": "Divisibility Rules & All 25 Prime Numbers (1–100)",
        "category": "MODULE 2A • NUMBER SHORTCUTS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు 'Divisible' అంటే ఏంటో clear గా తెలుసుకుందాం: ఒక number ని divide చేసినప్పుడు remainder 0 వస్తే, అది exact గా divisible అయినట్టు!",
                "ముందు divisibility అంటే ఏంటో basic నుండి చూద్దాం. Divide చేసినప్పుడు remainder zero వస్తే అది exact division అవుతుంది. ఇది fractions fast గా cut చేయడానికి super tool.",
                "what_div", 1.2
            ),
            L(
                "మొదట Rules 2, 3, 4 & 5 ఒక్కొక్కటిగా చూద్దాం: Rule 2 — చివరి digit even (0,2,4,6,8). Rule 3 — మొత్తం digits sum 3 తో పోవాలి. Rule 4 — last 2 digits 4 తో పోవాలి. Rule 5 — చివర 0 లేదా 5.",
                "First group, rules two, three, four, five. Rule two: last digit even ఉండాలి. Rule three: digit sum three తో divide అవ్వాలి. Rule four: last two digits four తో divide అవ్వాలి. Rule five: చివర zero లేదా five ఉండాలి.",
                "r_2345", 1.5, "click"
            ),
            L(
                "ఇప్పుడు Rules 6, 8 & 9: Rule 6 — 2 అండ్ 3 రెండిటితో పోవాలి. Rule 8 — last 3 digits 8 తో పోవాలి. Rule 9 — మొత్తం digits sum 9 తో పోవాలి!",
                "Second group: rules six, eight, nine. Rule six: two అండ్ three both తో divide అవ్వాలి. Rule eight: last three digits eight తో పోవాలి. Rule nine: digit sum nine తో divide అవ్వాలి.",
                "r_689", 1.4, "click"
            ),
            L(
                "కానీ Rule 3 & 9 కి digit sum ఎందుకు పని చేస్తుంది? Proof చూడండి: 10 = 9 + 1, 100 = 99 + 1 — అంటే ప్రతి 10ⁿ లో 9 తీసేస్తే remainder 1 మాత్రమే మిగులుతుంది! అందుకే ఏ number కైనా దాని total digit sum సరిగ్గా 9 తో వచ్చే remainder ని ఇస్తుంది.",
                "Three ఇంకా nine కి digit sum ఎందుకు పని చేస్తుందో simple proof చూడండి. Ten అంటే nine plus one, one hundred అంటే ninety-nine plus one, one thousand అంటే nine ninety-nine plus one. అంటే ప్రతి place value కి nine తో remainder one మాత్రమే వస్తుంది. అందుకే digits అన్నీ add చేస్తే divide అవుతుందో లేదో తెలుస్తుంది.",
                "why_3_9", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు Special Rule 11 — Alternating Sums Rule: Right నుండి alternate digits తీసుకోండి — Odd positions sum ఇంకా Even positions sum మధ్య difference 0 లేదా 11 multiple అయితే ఆ number exact గా 11 తో divide అవుతుంది!",
                "ఇప్పుడు rule eleven చూడండి. Right నుండి alternate positions తీసుకొని, odd places sum అండ్ even places sum calculate చేయండి. రెండింటి మధ్య difference zero లేదా eleven multiple రావాలి.",
                "r11_rule", 1.4, "click"
            ),
            L(
                "9,152 trace చేద్దాం: Odd positions (9 + 5 = 14). Even positions (1 + 2 = 3).",
                "Example nine thousand one hundred fifty-two trace చేద్దాం. Odd positions nine plus five equals fourteen. Even positions one plus two equals three.",
                "r11_trace", 1.3, "click"
            ),
            L(
                "Difference: 14 − 3 = 11! ఇది 11 multiple కాబట్టి YES, 9,152 is divisible by 11 ✓!",
                "Difference fourteen minus three equals eleven. Eleven అనేది eleven table లో పోతుంది కాబట్టి yes, nine one five two is cleanly divisible by eleven.",
                "r11_ans", 1.4, "chime"
            ),
            L(
                "ఇప్పుడు 'Prime Number' అంటే ఏంటి? ఏ number కి అయితే కేవలం 2 exact factors మాత్రమే ఉంటాయో (1 ఇంకా అదే number!) దానిని Prime Number అంటారు. చాలా important note: '1' కి కేవలం ఒక్క factor నే ఉంది కాబట్టి '1' prime number కాదు!",
                "ఇప్పుడు అసలు prime number అంటే ఏంటో clear గా తెలుసుకుందాం. ఏ number కి అయితే కేవలం two factors మాత్రమే ఉంటాయో, అంటే one అండ్ itself మాత్రమే ఉంటాయో, వాటినే primes అంటారు. Number one కి only single factor ఉంటుంది కాబట్టి one prime number కాదు.",
                "what_prime", 1.5, "pop"
            ),
            L(
                "1 నుండి 100 వరకు మొత్తం 25 primes ఉన్నాయి — వాటిని two parts గా చూద్దాం. First Half (2 నుండి 47): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.",
                "One నుండి hundred లోపు twenty-five primes ని two clean groups లో చూద్దాం. First half: two, three, five, seven, eleven, thirteen, seventeen, nineteen, twenty-three, twenty-nine, thirty-one, thirty-seven, forty-one, forty-three, forty-seven.",
                "primes_1", 1.4, "click"
            ),
            L(
                "Second Half (53 నుండి 97): 53, 59, 61, 67, 71, 73, 79, 83, 89, 97. Note: 2 ఒక్కటే even prime, ఇంకా 91 (7×13) prime కాదు!",
                "Second half: fifty-three, fifty-nine, sixty-one, sixty-seven, seventy-one, seventy-three, seventy-nine, eighty-three, eighty-nine, ninety-seven. Ninety-one అనేది seven times thirteen కాబట్టి prime కాదు.",
                "primes_2", 1.4, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Check చేయండి: Q1) 7,236 అనేది 8 తో divide అవుతుందా?   Q2) 90 తర్వాత వచ్చే smallest prime number ఏది?",
                "Pause and try. First question: seven thousand two hundred thirty-six eight తో divide అవుతుందా? Second question: ninety తర్వాత smallest prime number ఏది?",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: NO ❌! ఎందుకంటే last 3 digits 236 ని 8 తో divide చేస్తే 236 = 8 × 29 + 4 (remainder 4 వస్తుంది).",
                "Answer one: No. ఎందుకంటే last three digits two hundred thirty-six, eight తో exact divide అవ్వదు.",
                "ans_q1", 1.2, "chime"
            ),
            L(
                "Answer 2: 97 ✓! (91 = 7×13, 93 = 3×31, 95 = 5×19 అన్నీ composite కాబట్టి 97 ఒక్కటే prime).",
                "Answer two: ninety-seven. ఎందుకంటే ninety-one, ninety-three, ninety-five అన్నీ composite numbers.",
                "ans_q2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 4: TABLES 1-20 & SQUARES 1-30 (ONE GROUP AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v2_04_tables_squares",
        "title": "Tables 1–20 Mind Split & Squares 1²–30² Step-by-Step",
        "category": "MODULE 2A • MEMORY ENGINE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు అసలు calculation engine build చేద్దాం: ముందు Tables 1 నుండి 20! మీకు 1–10 tables already తెలుసు — మరి 11–20 కోసం table బట్టీ పట్టకుండా Mind-Split వాడదాం.",
                "ఇప్పుడు memory base engine start చేద్దాం. Tables one to twenty లో one to ten మీకు already తెలుసు. Eleven నుండి twenty వరకు smart గా Mind Split method వాడదాం.",
                "what_split", 1.2
            ),
            L(
                "ఉదాహరణకు 17 × 6 చేయాలంటే 17 ని (10 + 7) గా విడగొట్టండి: 10 × 6 = 60, ఇంకా 7 × 6 = 42. ఇప్పుడు 60 + 42 = 102 ✓! అలాగే 19 × 7 అంటే (10×7 = 70) + (9×7 = 63) = 133 ✓ — paper లేకుండా 1 second లో answer వస్తుంది!",
                "Example seventeen times six అంటే, seventeen ని ten plus seven గా split చేయండి. Ten times six sixty, plus seven times six forty-two equals one hundred two. అలాగే nineteen times seven అంటే seventy plus sixty-three equals one thirty-three. ఒక్క second లో answer.",
                "split_ex", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు 'Square' అంటే ఏంటో 5 seconds లో చూద్దాం: n² అంటే n × n — అంటే n side ఉన్న ఒక చదరపు box area! గుర్తుంచుకోండి: 5² అంటే 5+5 కాదు, 5 × 5 = 25.",
                "ఇప్పుడు square అంటే ఏంటో basic నుండి చూద్దాం. n squared అంటే ఒక number ని అదే number తో multiply చేయడం, n times n. Five squared అంటే five times five twenty-five, five plus five కాదు.",
                "what_sq", 1.2, "click"
            ),
            L(
                "Squares 1 నుండి 30 ఒకేసారి బట్టీ పట్టకండి — 3 small rows గా చదువుదాం. Row 1 (1² నుండి 10²): 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.",
                "Thirty squares ఒకేసారి చూడకుండా three calm rows గా నేర్చుకుందాం. First row, one to ten: one, four, nine, sixteen, twenty-five, thirty-six, forty-nine, sixty-four, eighty-one, one hundred.",
                "sq_row1", 1.3, "click"
            ),
            L(
                "Row 2 (11² నుండి 20² — ఇవి చాలా exam questions లో direct వస్తాయి): 121, 144, 169, 196, 225, 256, 289, 324, 361, 400.",
                "Second row, eleven to twenty, exam favorite squares: one twenty-one, one forty-four, one sixty-nine, one ninety-six, two twenty-five, two fifty-six, two eighty-nine, three twenty-four, three sixty-one, four hundred.",
                "sq_row2", 1.4, "pop"
            ),
            L(
                "Row 3 (21² నుండి 30²): 441, 484, 529, 576, 625, 676, 729, 784, 841, 900. Note: 24² (576) ఇంకా 26² (676) endings సేమ్ 76, ఇంకా 21² (441) & 29² (841) 41 తో end అవుతాయి!",
                "Third row, twenty-one to thirty: four forty-one, four eighty-four, five twenty-nine, five seventy-six, six twenty-five, six seventy-six, seven twenty-nine, seven eighty-four, eight forty-one, nine hundred.",
                "sq_row3", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Picture Proof: ఒకవేళ 25² గుర్తుండి 26² మర్చిపోతే ఏం చేయాలి? Side n square నుండి (n+1) square కి వెళ్ళడానికి 2 strips of n + 1 corner block add అవుతాయి: (n+1)² = n² + n + (n+1)!",
                "Picture proof చూడండి. Side n ఉన్న square నుండి next square n plus one కి వెళ్ళాలంటే, two strips of length n ఇంకా one corner block add చేయాలి. అంటే next square equals old square plus old number plus new number.",
                "sq_proof", 1.5, "click"
            ),
            L(
                "Trace 26²: 25² = 625 అని మీకు తెలుసు — దానికి 25 + 26 = 51 add చేయండి: 625 + 51 = 676 ✓! ఇదే logic తో 31² = 30² (900) + 30 + 31 = 961 ✓! ఒక్క multiplication లేకుండా instant గా వస్తుంది.",
                "Example trace: twenty-six squared అంటే twenty-five squared six twenty-five, plus twenty-five plus twenty-six, six seventy-six. ఇదే logic తో thirty-one squared equals nine hundred plus thirty plus thirty-one, nine sixty-one.",
                "sq_trace", 1.5, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Fast recall చేయండి: 1) 19²,   2) 24²,   3) 16 × 15.",
                "Pause and try. Recall quickly: nineteen squared, twenty-four squared, ఇంకా sixteen times fifteen.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answers check: 19² = 361 ✓,  24² = 576 ✓,  ఇంకా 16 × 15 = 15² + 15 = 225 + 15 = 240 ✓! ఇవి వెంటనే వస్తే మీరు super track లో ఉన్నారు.",
                "Answers check చేద్దాం. Nineteen squared three sixty-one. Twenty-four squared five seventy-six. Sixteen times fifteen equals fifteen squared plus fifteen, two forty. ఇవి వెంటనే వస్తే super track.",
                "ans_sq", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 5: CUBES 1-15, SQUARE ROOTS & CUBE ROOTS
    # ------------------------------------------------------------------
    {
        "id": "v2_05_cubes_roots",
        "title": "Cubes 1³–15³, Square Roots & Cube Roots From Zero",
        "category": "MODULE 2A • CUBES & ROOTS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు 'Cube' అంటే ఏంటి? n³ అంటే n × n × n — ఒకే number ని 3 సార్లు multiply చేయడం! మనం 1 నుండి 15 cubes తప్పకుండా గుర్తుంచుకోవాలి — Number Series లో ఇవి 50% questions లో వస్తాయి.",
                "ముందు cube అంటే ఏంటో clear గా చూద్దాం. Cube అంటే ఒకే number ని three times multiply చేయడం. One నుండి fifteen cubes తప్పనిసరి, ఎందుకంటే number series అండ్ simplification లో ఇవి చాలా ఎక్కువ వస్తాయి.",
                "what_cube", 1.3
            ),
            L(
                "First Group (1³ నుండి 10³): 1, 8, 27, 64, 125, 216, 343, 512, 729, 1,000.",
                "First group, one to ten cubes: one, eight, twenty-seven, sixty-four, one twenty-five, two sixteen, three forty-three, five twelve, seven twenty-nine, one thousand.",
                "cubes_10", 1.3, "click"
            ),
            L(
                "Second Group (11³ నుండి 15³ — Mains ఇంకా Number Series లో VIPs!): 11³ = 1,331,  12³ = 1,728,  13³ = 2,197,  14³ = 2,744,  15³ = 3,375.",
                "Second group, eleven to fifteen cubes: thirteen thirty-one, seventeen twenty-eight, twenty-one ninety-seven, twenty-seven forty-four, ఇంకా thirty-three seventy-five. వీటిని flashcards లో ముందుగా lock చేయండి.",
                "cubes_15", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు 'Square Root' (√) అంటే ఏంటి? Square కి exact reverse! ఉదాహరణకు 7² = 49 అయితే √49 = 7. మరి 1,369 లాంటి పెద్ద number వస్తే paper పై long division ఎలా avoid చేయాలి?",
                "ఇప్పుడు square root అంటే ఏంటో చూద్దాం. ఇది square కి exactly reverse. Seven squared forty-nine అయితే, square root of forty-nine equals seven. పెద్ద numbers కి smart ending-digit rule వాడదాం.",
                "what_root", 1.3, "click"
            ),
            L(
                "పెద్ద perfect squares కి Last-Digit Pairs rule చాలా easy: చివర 1 ఉంటే 1 లేదా 9, 4 ఉంటే 2 లేదా 8, 9 ఉంటే 3 లేదా 7, 6 ఉంటే 4 లేదా 6, చివర 5 కి 5 మాత్రమే! (అన్నీ pair sums = 10 గమనించండి).",
                "పెద్ద square roots కోసం last-digit pair rule: ending one అయితే one or nine, four అయితే two or eight, nine అయితే three or seven, six అయితే four or six, five కి five మాత్రమే. ప్రతి pair sum ten అవుతుంది కాబట్టి గుర్తుపెట్టుకోవడం చాలా easy.",
                "sqrt_pairs", 1.5, "click"
            ),
            L(
                "√1,369 ని 3 clean steps లో solve చేద్దాం — Step 1: 30² = 900 ఇంకా 40² = 1,600 కాబట్టి 1,369 అనేది 30s లో ఉంది!",
                "Example square root of thirteen sixty-nine trace చేద్దాం. Step one: thirty squared nine hundred, forty squared sixteen hundred, కాబట్టి answer thirties లో ఉంటుంది.",
                "tr1369_s1", 1.2, "pop"
            ),
            L(
                "Step 2: Last digit 9 ఉంది -> కాబట్టి ending 3 లేదా 7 అవ్వాలి, అంటే answer 33 లేదా 37 మాత్రమే!",
                "Step two: ending digit nine కాబట్టి answer thirty-three లేదా thirty-seven మాత్రమే అవ్వాలి.",
                "tr1369_s2", 1.2, "click"
            ),
            L(
                "Step 3 (Decider): మధ్యలో ఉన్న 35² = 1,225 కంటే 1,369 పెద్దది! కాబట్టి పెద్ద option 37 ✓! (2 seconds!)",
                "Step three: middle number thirty-five squared twelve twenty-five కంటే thirteen sixty-nine పెద్దది కాబట్టి answer thirty-seven.",
                "tr1369_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Cube Roots (∛) — ఇది Square Root కంటే ఇంకా easy! ఎందుకు? ప్రతి digit cube చివరి digit చూస్తే: 2³ = 8 ఇంకా 8³ = 512 (ending 2), 3³ = 27 (ending 7) ఇంకా 7³ = 343 (ending 3) — అందుకే కేవలం 2 ⟷ 8 ఇంకా 3 ⟷ 7 మాత్రమే swap అవుతాయి, మిగతావన్నీ same!",
                "ఇప్పుడు cube roots, ఇది ఇంకా super easy. ఎందుకంటే two cubed eight, eight cubed ends in two; three cubed ends in seven, seven cubed ends in three. కాబట్టి కేవలం two అండ్ eight swap అవుతాయి, three అండ్ seven swap అవుతాయి. మిగతా digits అన్నీ same ఉంటాయి.",
                "cbrt_pairs", 1.5, "click"
            ),
            L(
                "∛6,859 trace చేద్దాం — Step 1: Last 3 digits (859) cover చేయండి! మిగిలింది 6 — అది 1³ (1) ఇంకా 2³ (8) మధ్య ఉంది కాబట్టి tens digit = 1!",
                "Trace cube root of six thousand eight fifty-nine. Last three digits cover చేస్తే six మిగులుతుంది. Six అనేది one cubed ఇంకా two cubed మధ్య ఉంది, so tens digit one.",
                "tr6859_s1", 1.3, "click"
            ),
            L(
                "Step 2: చివరి digit 9 కాబట్టి swap లేదు (unit = 9) -> Answer = 19 ✓!",
                "Ending digit nine కాబట్టి same nine వస్తుంది. Exact answer nineteen.",
                "tr6859_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) √2,704 = ?,   2) ∛3,375 = ?.",
                "Pause and try. Question one: square root of twenty-seven zero four. Question two: cube root of thirty-three seventy-five.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 50² (2,500) నుండి 60² (3,600) మధ్య, చివర 4 (52 or 58), 55² (3,025) కంటే చిన్నది కాబట్టి 52 ✓!",
                "Answer one: twenty-seven zero four అనేది fifty-five squared కంటే తక్కువ కాబట్టి fifty-two.",
                "ans_q1", 1.2, "chime"
            ),
            L(
                "Answer 2: Last 3 cover చేస్తే 3 (1³ ఇంకా 2³ మధ్య -> 1), చివర 5 -> Answer 15 ✓!",
                "Answer two: cube root of thirty-three seventy-five equals fifteen.",
                "ans_q2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 6: FRACTION TO PERCENTAGE MASTER TABLE (1 FAMILY AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v2_06_fraction_percent",
        "title": "Fraction to Percentage Table: Learn By Families",
        "category": "MODULE 2A • GOLDEN CONVERSION TABLE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక fundamental concept: Fraction ని Percentage లోకి ఎందుకు మారుస్తాం? ఎందుకంటే '16.67% of 360' ని multiply చేయడం కష్టం, కానీ '1/6 × 360 = 60' 1 second లో అవుతుంది! ఈ ఒక్క conversion మీ entire DI ఇంకా Simplification speed ని triple చేస్తుంది.",
                "ముందు అసలు ఈ fraction to percentage table ఎందుకు నేర్చుకుంటామో clear గా చూడండి. Sixteen point six seven percent of three sixty paper పై compute చేయడం చాలా కష్టం, కానీ దానిని one sixth అని గుర్తిస్తే three sixty divided by six equals sixty, just one second లో వస్తుంది. ఇది D I అండ్ simplification లో మీ speed ని triple చేస్తుంది.",
                "what_pct", 1.5
            ),
            L(
                "మరి ఈ numbers ఎలా పుడతాయి? Very simple: ప్రతి fraction 1/n లో percentage = 100 ÷ n! ఉదాహరణకు 1/8 = 100 ÷ 8 = 12.5%! మీరు exam లో ఎప్పుడైనా ఏదైనా fraction మర్చిపోతే వెంటనే 100 ని denominator తో divide చేసి ఆ value ని తెచ్చుకోవచ్చు.",
                "ఈ table values ఎక్కడి నుండి పుడతాయో simple reason చూడండి: ప్రతి one over n fraction percentage కేవలం one hundred divided by n మాత్రమే. One eighth అంటే one hundred divided by eight equals twelve point five percent. Exam లో ఏదైనా మర్చిపోతే hundred ని denominator తో divide చేస్తే చాలు.",
                "why_pct", 1.5, "click"
            ),
            L(
                "ఇప్పుడు entire table ని ఒకేసారి చూడకుండా 4 neat groups లో నేర్చుకుందాం. Group 1 (1/2 నుండి 1/10): 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/7 = 14.29%, 1/8 = 12.5%, 1/9 = 11.11%, 1/10 = 10%.",
                "Four neat groups లో నేర్చుకుందాం. Group one: one half fifty, one third thirty-three point three three, one fourth twenty-five, one fifth twenty, one sixth sixteen point six seven, one seventh fourteen point two nine, one eighth twelve point five, one ninth eleven point one one, one tenth ten percent.",
                "tbl_g1", 1.5, "click"
            ),
            L(
                "Group 2 (1/11 నుండి 1/20): 1/11 = 9.09%, 1/12 = 8.33%, 1/13 = 7.69%, 1/14 = 7.14%, 1/15 = 6.67%, 1/16 = 6.25%, 1/17 = 5.88%, 1/18 = 5.55%, 1/19 = 5.26%, 1/20 = 5%.",
                "Group two, eleven to twenty: one eleventh nine point zero nine, one twelfth eight point three three, one thirteenth seven point six nine, one fourteenth seven point one four, one fifteenth six point six seven, one sixteenth six point two five, one seventeenth five point eight eight, one eighteenth five point five five, one nineteenth five point two six, one twentieth five percent.",
                "tbl_g2", 1.5, "click"
            ),
            L(
                "Group 3 (Exam Favorite Multiples): 2/3 = 66.67%, 3/4 = 75%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%, 5/6 = 83.33%.",
                "Group three, most repeated multiples: two thirds sixty-six point six seven, three fourths seventy-five, three eighths thirty-seven point five, five eighths sixty-two point five, seven eighths eighty-seven point five, five sixths eighty-three point three three.",
                "tbl_mult", 1.4, "pop"
            ),
            L(
                "Group 4 (Sevenths Magic Pattern — అన్నీ 14.2857 multiples, కేవలం cyclic rotation!): 2/7 = 28.57%, 3/7 = 42.86%, 4/7 = 57.14%, 5/7 = 71.43%, 6/7 = 85.71%.",
                "Group four, sevenths pattern. One seventh fourteen point two nine కాబట్టి అన్నీ దానికి multiples: two sevenths twenty-eight point five seven, three sevenths forty-two point eight six, four sevenths fifty-seven point one four, five sevenths seventy-one point four three, six sevenths eighty-five point seven one.",
                "tbl_sev", 1.5, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 7/16 as %,   2) 3/8 of 640,   3) 5/9 ఇంకా 4/7 లో ఏది పెద్దది?",
                "Pause and try. Question one: seven sixteenths as percentage. Question two: three eighths of six forty. Question three: five ninths ఇంకా four sevenths లో ఏది bigger?",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 1/16 = 6.25% కాబట్టి 7 × 6.25% = (7×6) + (7×0.25) = 42 + 1.75 = 43.75% ✓!",
                "Answer one: one sixteenth equals six point two five percent. So seven times six point two five equals forty-three point seven five percent.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2: ముందు 8 తో divide చేయండి -> 640 ÷ 8 = 80 -> తర్వాత 80 × 3 = 240 ✓!",
                "Answer two: first six forty divided by eight equals eighty, times three equals two forty.",
                "ans_2", 1.2, "chime"
            ),
            L(
                "Answer 3 (Cross Multiply Compare Trick): LCM కనుక్కోకుండా cross multiply చేయండి: 5 × 7 = 35 vs 4 × 9 = 36 -> 36 పెద్దది కాబట్టి 4/7 పెద్దది ✓!",
                "Answer three: L C M లేకుండా cross multiply చేయండి. Left five times seven thirty-five, right four times nine thirty-six. Thirty-six bigger కాబట్టి four sevenths bigger.",
                "ans_3", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 7: MODULE 2A REAL EXAM LINK (1 QUESTION AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v2_07_exam_link_2a",
        "title": "Exam Link 2A: Where Memory Saves 20 Seconds Per Sum",
        "category": "MODULE 2A • REAL EXAM TRACES",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు మనం build చేసిన Memory Base real exam questions లో 20 seconds ఎలా save చేస్తుందో 4 actual exam questions ద్వారా ఒక్కొక్కటిగా ప్రశాంతంగా చూద్దాం.",
                "ఇప్పుడు మనం నేర్చుకున్న memory base real exam hall లో ఎంత time save చేస్తుందో four real questions ఒక్కొక్కటిగా solve చేసి చూద్దాం.",
                "intro", 1.1
            ),
            L(
                "Exam Q1 (Simplification): √784 + ∛1,728 + 15² = ? Normal student root, cube root paper పై కనుక్కొని 25 seconds పోగొట్టుకుంటాడు!",
                "Exam question one, simplification: square root of seven eighty-four plus cube root of seventeen twenty-eight plus fifteen squared. Normal గా చేస్తే twenty-five seconds పడుతుంది.",
                "q1_q", 1.2, "pop"
            ),
            L(
                "Memory recall: √784 = 28, ∛1,728 = 12, 15² = 225 -> 28 + 12 + 225 = 40 + 225 = 265 ✓! కేవలం 5 seconds లో 1 mark confirmed!",
                "కానీ memory recall తో twenty-eight plus twelve forty, plus two twenty-five equals two sixty-five. కేవలం five seconds లో answer.",
                "q1_ans", 1.4, "chime"
            ),
            L(
                "Exam Q2 (Number Series): 2, 9, 28, 65, 126, ? Cubes 1³ నుండి 6³ దాకా brain లో ready ఉంటే చూడగానే pattern మెరుస్తుంది!",
                "Exam question two, number series: two, nine, twenty-eight, sixty-five, one twenty-six, next ఏంటి? Cubes brain లో ఉంటే చూసిన వెంటనే pattern కనిపిస్తుంది.",
                "q2_q", 1.2, "pop"
            ),
            L(
                "Pattern: 1³+1, 2³+1, 3³+1, 4³+1, 5³+1 -> కాబట్టి next term 6³ + 1 = 216 + 1 = 217 ✓!",
                "ఇవి cubes plus one: one cubed plus one నుండి five cubed plus one వరకు. Next six cubed plus one equals two sixteen plus one, two seventeen.",
                "q2_ans", 1.4, "chime"
            ),
            L(
                "Exam Q3 (Number Series): 3, 8, 15, 24, 35, ? ఇవి మన squares table పక్కనే ఉన్నాయి — తేడాలు వెతకాల్సిన అవసరమే లేదు!",
                "Exam question three: three, eight, fifteen, twenty-four, thirty-five. Squares table గుర్తుంటే ఇవి చూడగానే కనపడతాయి.",
                "q3_q", 1.2, "pop"
            ),
            L(
                "Pattern: 2²−1, 3²−1, 4²−1, 5²−1, 6²−1 -> సో next 7² − 1 = 49 − 1 = 48 ✓!",
                "ఇవి squares minus one. Next seven squared minus one equals forty-nine minus one, forty-eight.",
                "q3_ans", 1.4, "chime"
            ),
            L(
                "Exam Q4 (Data Interpretation %): DI table లో 360 అనేది 480 లో ఎంత percent అని అడుగుతారు — 360×100÷480 చేయకండి!",
                "Exam question four, D I ratio: three sixty అనేది four eighty లో ఎంత percent? Multiply by hundred చేయకండి.",
                "q4_q", 1.2, "pop"
            ),
            L(
                "360 / 480 ని 120 table తో cut చేస్తే 3/4 -> మన Fraction table నుండి 3/4 = 75% ✓! Division లేకుండా instant answer!",
                "Three sixty over four eighty cancel చేస్తే three fourths. Fraction table నుండి direct గా seventy-five percent.",
                "q4_ans", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 8: HOW TO LOCK THIS INTO LONG-TERM MEMORY
    # ------------------------------------------------------------------
    {
        "id": "v2_08_memory_system",
        "title": "How to Lock This Into Long-Term Memory (Flashcard System)",
        "category": "MODULE 2A • REVISION ENGINE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఒక్క రోజు చదివితే 1 week తర్వాత మన brain దానిని natural గా మర్చిపోతుంది (Forgetting Curve). కాబట్టి tables, squares ఇంకా fractions ని permanent memory లోకి పంపాలంటే రోజూ కేవలం 10-minute Flashcard System చాలు.",
                "ఒక్క రోజు చదివి వదిలేస్తే one week తర్వాత మన brain మర్చిపోతుంది. దీనినే forgetting curve అంటారు. Tables, squares, cubes permanent గా గుర్తుండాలంటే daily ten-minute flashcard system best.",
                "why_forget", 1.3
            ),
            L(
                "Step 1: చిన్న paper cards పై ఒక side Question (ఉదా: 19², 3/8, 13³) రాయండి, వెనుక side Answer రాయండి — book లో వరుసగా చదివే కంటే random గా test చేసుకోవడం చాలా effective!",
                "Step one: small cards ముందు side question, వెనుక side answer రాయండి. Random గా ఒక card తీసి test చేసుకుంటే brain fast గా train అవుతుంది.",
                "make_cards", 1.3, "click"
            ),
            L(
                "Step 2 (2-Second Exam Rule): Card చూసిన 2 seconds లోపు answer వస్తే 'DONE PILE' లో వేయండి — 3 seconds కంటే ఎక్కువ ఆలోచించాల్సి వస్తే అది exam కి ready కాదు కాబట్టి 'PRACTICE PILE' లోనే ఉంచండి.",
                "Step two, two-second exam rule: card చూసిన two seconds లోపు answer వస్తే done pile లో పెట్టండి. ఆలోచించాల్సి వస్తే practice pile లోనే ఉంచి మళ్ళీ revise చేయండి.",
                "two_piles", 1.4, "pop"
            ),
            L(
                "Step 3 (Day 3 & Day 7 Lock): Done pile ని కూడా 3 days తర్వాత ఇంకా 7 days తర్వాత మళ్ళీ test చేయండి — ఇలా spaced revision చేస్తే exam stress లో కూడా zero delay తో గుర్తుకొస్తాయి!",
                "Step three: done pile ని three days ఇంకా seven days తర్వాత మళ్ళీ check చేయండి. ఈ spaced revision వల్ల exam hall లో అస్సలు మర్చిపోరు.",
                "revise_days", 1.4, "click"
            ),
            L(
                "Companion Worksheet లోని Level 1 (20 Qs) finish చేయండి — ఇప్పుడు Part 2B Fast Methods కి వెళ్దాం!",
                "Companion worksheet లో level one, twenty questions solve చేసి, ఇప్పుడు మనం part two B fast calculation methods లోకి వెళ్దాం.",
                "homework", 1.4, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 9: MODULE 2B INTRO & 5 SPEED POWERS
    # ------------------------------------------------------------------
    {
        "id": "v2_09_fast_methods_intro",
        "title": "Module 2B: Fast Calculation Recall & 5 Speed Powers",
        "category": "MODULE 2B • SPEED ENGINE INTRO",
        "accent": TEAL,
        "lead": 0.8,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Part 2B! ముందు Part 2A లో నేర్చుకున్న memory నుండి ఒక quick 3-question check: 17² ఎంత? ∛1,728 ఎంత? ఇంకా 1/8 percentage లో ఎంత?",
                "Welcome to Part two B. ముందు part two A నుండి ఒక quick three-question warm up. Seventeen squared ఎంత? Cube root of seventeen twenty-eight ఎంత? One eighth percentage లో ఎంత?",
                "recall_q", 1.8, "click"
            ),
            L(
                "Answers: 289, 12, ఇంకా 12.5%! మీకు 2 seconds లోపు గుర్తొస్తే super — కొంచెం slow అనిపిస్తే మీ 2A cards ని ఇంకొక 10 minutes refresh చేయండి.",
                "Answers: two eighty-nine, twelve, ఇంకా twelve point five percent. Two seconds లోపు వస్తే మీ memory base ready. లేదంటే flash cards ఇంకొక ten minutes revise చేయండి.",
                "recall_a", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు ఆ ready-made memory పై నిలబడి 5 fast calculation powers నేర్చుకుందాం. Powers 1 & 2: Left-to-Right Add/Subtract ఇంకా Friendly-Number Multiplication (5, 25, 125, 9, 99).",
                "ఇప్పుడు five game-changing calculation powers నేర్చుకుందాం. First two: paper లేకుండా left-to-right add అండ్ subtract, ఇంకా friendly numbers five, twenty-five, one twenty-five, nine, ninety-nine తో multiply.",
                "m_12", 1.3, "pop"
            ),
            L(
                "Powers 3 & 4: ఏ number నైనా 2 seconds లో Multiply by 11, ఇంకా long division లేకుండా Fast Division reverse hacks!",
                "Next two: multiply any number by eleven in two seconds, ఇంకా long division లేకుండా fast division shortcuts.",
                "m_34", 1.3, "pop"
            ),
            L(
                "Power 5: Percentages ని A% of B = B% of A ఇంకా 10% + 1% blocks గా break చేయడం! గుర్తుంచుకోండి: ప్రతి trick వెనుక logic కూడా చూస్తాం, అందువల్ల exam pressure లో కూడా మర్చిపోరు.",
                "Fifth power: percentages ని smart గా swap అండ్ split చేయడం. ప్రతి method వెనుక ఉన్న reason అర్థం చేసుకుంటాం, కాబట్టి pressure లో కూడా confuse అవ్వరు.",
                "m_5", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 10: LEFT-TO-RIGHT ADDITION & ROUND-NUMBER SUBTRACTION
    # ------------------------------------------------------------------
    {
        "id": "v2_10_add_subtract",
        "title": "Left-to-Right Addition & Round-Number Subtraction",
        "category": "MODULE 2B • ADD & SUBTRACT",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక simple question: మన brain numbers ని Left నుండి చదువుతుంది (Four thousand five hundred...) — మరి school లో మాత్రం right నుండి units add చేయమని ఎందుకు నేర్పారు?",
                "ముందు ఒక logical doubt: మన brain number ని ఎప్పుడూ left నుండి చదువుతుంది. కానీ school లో right నుండి units add చేస్తూ carry చేయడం నేర్పారు — అది mind కి చాలా slow.",
                "what_l2r", 1.3
            ),
            L(
                "Left నుండి Big Place Value (Thousands ⟶ Hundreds ⟶ Tens ⟶ Units) add చేస్తే carry headache తగ్గుతుంది ఇంకా answer వెంటనే build అవుతుంది!",
                "Left నుండి thousands, hundreds, tens, units add చేసుకుంటూ వస్తే paper లేకుండా mental గా fast answer వస్తుంది.",
                "what_l2r", 1.2, "click"
            ),
            L(
                "Trace చేద్దాం: 4,536 + 2,789 = ?",
                "Example trace: four thousand five thirty-six plus two thousand seven eighty-nine.",
                "add_q", 1.0, "pop"
            ),
            L(
                "Step 1 — Thousands & Hundreds: 4,000 + 2,000 = 6,000. తర్వాత 500 + 700 = 1,200 -> ఇప్పుడే running total 7,200!",
                "Step one: four thousand plus two thousand six thousand. Five hundred plus seven hundred twelve hundred, సో running total seven thousand two hundred.",
                "add_s1", 1.3, "click"
            ),
            L(
                "Step 2 — Tens & Units: 30 + 80 = 110 (7,310) -> చివరలో 6 + 9 = 15 -> Final answer = 7,325 ✓!",
                "Step two: thirty plus eighty one ten అంటే seven thousand three ten. Six plus nine fifteen, final answer seven thousand three twenty-five.",
                "add_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Subtraction లో Jump-Back Round Method అంటే ఏంటో చూద్దాం: ugly number minus చేసే బదులు, దగ్గరి clean zero-number minus చేసి extra తగ్గించిన balance తిరిగి add చేయండి — ఒక్క borrow అవసరం లేకుండా answer వస్తుంది!",
                "ఇప్పుడు subtraction concept: ugly number minus చేసే కంటే, దగ్గరి clean round number తీసేసి, మనం extra ఎంత minus చేసామో ఆ చిన్న balance వెనక్కి add చేయండి. అప్పుడు ఎప్పుడూ borrowing తలనొప్పి ఉండదు.",
                "what_jump", 1.4, "click"
            ),
            L(
                "Trace 6,418 − 2,997 = ? గమనించండి 2,997 అనేది 3,000 కంటే కేవలం 3 తక్కువ.",
                "Example six thousand four eighteen minus two thousand nine ninety-seven. ఇది three thousand కంటే just three తక్కువ.",
                "sub_q", 1.2, "pop"
            ),
            L(
                "Step 1: ముందు 6,418 − 3,000 = 3,418. మనం 3 ఎక్కువ తీసాం కాబట్టి ఆ 3 తిరిగి add చేయండి -> 3,418 + 3 = 3,421 ✓! Shop bill change కూడా ఇదే rule!",
                "Step one: ముందు three thousand subtract చేయండి, three thousand four eighteen వస్తుంది. Three వెనక్కి add చేస్తే three thousand four twenty-one. Shop change కి కూడా ఇదే fastest trick.",
                "sub_ans", 1.4, "chime"
            ),
            L(
                "ఇప్పుడు Bonus 9-and-10 Complement Rule: 9,000 − 4,386! ముందు 10,000 − 4,386 చూద్దాం (All from 9, Last from 10: 9−4=5, 9−3=6, 9−8=1, 10−6=4 ⟶ 5,614). 9,000 లో 1,000 తక్కువ కాబట్టి 4,614 ✓! (లేదా 8,999+1 లా చూస్తే (8−4)(9−3)(9−8)(10−6) = 4,614).",
                "ఇప్పుడు nine-and-ten shortcut. Nine thousand minus four thousand three eighty-six కోసం ముందు ten thousand నుండి తీసేయండి: nine minus four five, nine minus three six, nine minus eight one, ten minus six four, అంటే five six one four. ఇది nine thousand కాబట్టి one thousand తగ్గిస్తే answer four thousand six fourteen.",
                "rule_9_10", 1.6, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Mental గా solve చేయండి: 1) 4,536 + 2,789,   2) 9,000 − 4,386,   3) 6,418 − 2,997.",
                "Pause and try. Mind లో try చేయండి. Four five three six plus two seven eight nine. Nine thousand minus four three eight six. Six four one eight minus two nine nine seven.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Verify Answers: 1) 7,325 ✓,   2) 4,614 ✓,   3) 3,421 ✓!",
                "Verify answers: seven three two five, four six one four, అండ్ three four two one.",
                "ans_all", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 11: FRIENDLY-NUMBER MULTIPLICATION (5, 25, 125, 9, 99)
    # ------------------------------------------------------------------
    {
        "id": "v2_11_multiply_friendly",
        "title": "Friendly-Number Multiplication: 5, 25, 125, 9 & 99",
        "category": "MODULE 2B • FRIENDLY NUMBERS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు అసలు 'Friendly Base Swap' అంటే ఏంటి? 5, 25, 125 లేదా 9, 99 తో directly multiply చేయడం కష్టం — కానీ వీటి వెనుక 10, 100, 1,000 దాగి ఉన్నాయి! మనం కేవలం friendly zero numbers తో swap చేస్తాం అంతే.",
                "ముందు అసలు friendly base swap ఎందుకు పని చేస్తుందో చూద్దాం. Five, twenty-five, one twenty-five తో hard గా multiply చేసే బదులు, వాటిని ten, hundred, thousand లోకి మార్చుకుంటే two seconds లో mental గా answer వస్తుంది.",
                "what_base", 1.4
            ),
            L(
                "Trick 1 (Multiply by 5 = ×10 ÷ 2): 5 అంటే 10 లో half! Trace 64 × 5: 640 లో half = 320 ✓! అలాగే 72 × 5 = 720 లో half = 360 ✓!",
                "Trick one: five అంటే ten divided by two. Sixty-four times five అంటే six forty లో half, three twenty. అలాగే seventy-two times five అంటే seven twenty లో half, three sixty.",
                "tr_5", 1.4, "click"
            ),
            L(
                "Trick 2 (Multiply by 25 = ×100 ÷ 4): 25 అంటే 100 లో quarter! Trace 52 × 25: 5,200 ÷ 4 = 1,300 ✓! అలాగే 44 × 25 = 4,400 ÷ 4 = 1,100 ✓!",
                "Trick two: twenty-five అంటే hundred divided by four. Fifty-two times twenty-five అంటే five thousand two hundred divided by four, thirteen hundred. అలాగే forty-four times twenty-five equals eleven hundred.",
                "tr_25", 1.4, "click"
            ),
            L(
                "Trick 3 (Multiply by 125 = ×1,000 ÷ 8): Trace 88 × 125: 88,000 ÷ 8 = 11,000 ✓! Paper కూడా అక్కర్లేదు — ఎందుకంటే 125 × 8 = 1,000!",
                "Trick three: one twenty-five అంటే thousand divided by eight. Eighty-eight times one twenty-five అంటే eighty-eight thousand divided by eight, eleven thousand.",
                "tr_125", 1.4, "pop"
            ),
            L(
                "Trick 4 (Multiply by 9 = ×10 − number): 9 అంటే 10 కంటే 1 తక్కువ! Trace 73 × 9 -> 730 − 73 = 657 ✓! అలాగే 48 × 9 -> 480 − 48 = 432 ✓!",
                "Trick four: nine అంటే ten minus one. Seventy-three times nine అంటే seven thirty minus seventy-three equals six fifty-seven. అలాగే forty-eight times nine equals four eighty minus forty-eight, four thirty-two.",
                "tr_9", 1.4, "click"
            ),
            L(
                "Trick 5 (Multiply by 99 = ×100 − number, 999 = ×1000 − number): Trace 67 × 99 = 6,700 − 67 = 6,633 ✓! అలాగే 999 × 17 = 17,000 − 17 = 16,983 ✓!",
                "Trick five: ninety-nine అంటే hundred minus one. Sixty-seven times ninety-nine equals six thousand seven hundred minus sixty-seven, six thousand six thirty-three. ఇంకా nine ninety-nine times seventeen equals sixteen thousand nine eighty-three.",
                "tr_99", 1.5, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Fast గా solve చేయండి: 1) 88 × 125,   2) 73 × 9,   3) 67 × 99.",
                "Pause and try. Eighty-eight times one twenty-five, seventy-three times nine, అండ్ sixty-seven times ninety-nine.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1 check: 125 అంటే 1,000 ÷ 8 కాబట్టి 88 × 1,000 ÷ 8 = 11 × 1,000 = 11,000 ✓!",
                "Answer one trace: eighty-eight divided by eight equals eleven, times thousand equals eleven thousand.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2 check: 73 × (10 − 1) = 730 − 73 = 657 ✓!",
                "Answer two trace: seven thirty minus seventy-three equals six fifty-seven.",
                "ans_2", 1.2, "chime"
            ),
            L(
                "Answer 3 check: 67 × (100 − 1) = 6,700 − 67 = 6,633 ✓! మూడు pen లేకుండా వచ్చాయి కదూ!",
                "Answer three trace: six thousand seven hundred minus sixty-seven equals six thousand six thirty-three. Three sums అన్నీ mental గా వచ్చాయి.",
                "ans_3", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 12: MULTIPLY ANY NUMBER BY 11 IN 2 SECONDS
    # ------------------------------------------------------------------
    {
        "id": "v2_12_multiply_11",
        "title": "Multiply Any Number by 11: Neighbor Sum Rule & Why",
        "category": "MODULE 2B • NEIGHBOUR RULE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "11 తో ఏ number నైనా multiply చేయడం super simple — Step 1: First digit అలాగే రాయండి, మధ్యలో పక్కపక్క digits add చేయండి, చివర Last digit అలాగే రాయండి! Long multiplication అస్సలు వద్దు.",
                "Eleven తో ఏ number నైనా multiply చేయడం చాలా easy beginner method. First digit అలాగే రాయండి, మధ్యలో పక్కన ఉన్న neighbor digits add చేయండి, చివర last digit అలాగే రాయండి.",
                "what_11", 1.3
            ),
            L(
                "ఇంతకీ ఇది ఎందుకు పని చేస్తుంది? ఎందుకంటే 11 × N = 10N + N! అంటే 45 × 11 అంటే 450 + 45 మాత్రమే — ఒక place left కి shift చేసి add చేసినప్పుడు ఆటోమేటిక్ గా మధ్యలో 4 + 5 = 9 వస్తుంది!",
                "Proof చూడండి: eleven N అంటే ten N plus N. Forty-five times eleven అంటే four fifty plus forty-five. Number ని ఒక place left కి shift చేసి add చేయడం వల్లే మధ్యలో neighbor digits add అవుతాయి.",
                "why_11", 1.5, "click"
            ),
            L(
                "Example 1 చూద్దాం (No Carry — simplest case): 45 × 11 = ?",
                "Example one చూడండి: forty-five times eleven, carry లేని simple case.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "First digit 4, మధ్యలో 4 + 5 = 9, Last digit 5 -> Answer: 495 ✓!",
                "Four అలాగే పెట్టండి, మధ్యలో four plus five nine, చివర five. Answer four ninety-five.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "Example 2 చూద్దాం (With Carry — చాలా మంది confuse అయ్యేది): 86 × 11 = ? మధ్యలో 10 లేదా అంతకంటే ఎక్కువ వస్తే left digit కి 1 carry చేయాలి.",
                "Example two, carry వస్తే ఎలా చేయాలో చాలా careful గా చూడండి: eighty-six times eleven.",
                "ex2_q", 1.2, "pop"
            ),
            L(
                "8 | (8 + 6 = 14) | 6 -> 14 లో '4' ని మధ్యలో ఉంచి '1' ని left లోని 8 కి carry ఇస్తే (8 + 1) | 4 | 6 = 946 ✓!",
                "Eight plus six fourteen కాబట్టి four అక్కడ పెట్టి, extra one ని left లోని eight కి carry ఇవ్వండి. Eight plus one nine, సో answer nine forty-six.",
                "ex2_ans", 1.4, "chime"
            ),
            L(
                "Example 3 (3-Digit Chain): 352 × 11 = ? ఎంత పెద్ద number అయినా right నుండి ప్రక్కప్రక్క pairs add చేసుకుంటూ వెళ్ళండి.",
                "Example three, three-digit chain: three fifty-two times eleven. Right నుండి neighbor pairs add చేస్తూ వెళ్ళండి.",
                "ex3_q", 1.2, "pop"
            ),
            L(
                "3 | (3 + 5 = 8) | (5 + 2 = 7) | 2 -> Answer = 3,872 ✓! అలాగే 243 × 11 = 2 | 6 | 7 | 3 = 2,673 ✓!",
                "Three, three plus five eight, five plus two seven, two. Answer three thousand eight seventy-two. అలాగే two forty-three times eleven equals two thousand six seventy-three.",
                "ex3_ans", 1.5, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 86 × 11,   2) 352 × 11.",
                "Pause and try. Question one: eighty-six times eleven. Question two: three fifty-two times eleven.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 946 ✓!",
                "Answer one: nine forty-six.",
                "ans_1", 1.0, "chime"
            ),
            L(
                "Answer 2: 3,872 ✓!",
                "Answer two: three thousand eight seventy-two.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 13: FAST DIVISION & THREE GOLDEN PERCENTAGE HACKS
    # ------------------------------------------------------------------
    {
        "id": "v2_13_divide_percent",
        "title": "Fast Division Shortcuts & 3 Golden Percentage Hacks",
        "category": "MODULE 2B • DIVIDE & PERCENT",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Division కష్టంగా అనిపిస్తే ముందు దీని logic చూడండి: Divide చేయడం అంటే inverse multiplication! 5 అంటే 10÷2 కాబట్టి ÷5 = ×2 ÷ 10; 25 అంటే 100÷4 కాబట్టి ÷25 = ×4 ÷ 100!",
                "Division కష్టంగా అనిపిస్తే simple reason చూడండి. Division అనేది multiplication కి exact reverse. Divide by five అంటే ten over two కి reverse కాబట్టి multiply by two, divide by ten. Divide by twenty-five అంటే multiply by four, divide by hundred.",
                "what_div", 1.4
            ),
            L(
                "Divide by 5 (×2 చేసి ÷10): Trace 640 ÷ 5 -> ముందు 640 ని double చేయండి (1,280) -> చివరి 0 తీసేస్తే (÷10) = 128 ✓! 430 ÷ 5 -> 860 ÷ 10 = 86 ✓!",
                "Divide by five అంటే double చేసి ten తో divide చేయడం. Six forty double twelve eighty, zero తీసేస్తే one twenty-eight. అలాగే four thirty double eight sixty, answer eighty-six.",
                "div_5", 1.4, "click"
            ),
            L(
                "Divide by 25 (×4 చేసి ÷100): Trace 1,750 ÷ 25 -> 1,750 × 4 = 7,000 -> చివరి రెండు zeroes తీసేస్తే 70 ✓! ఒక్క 25 table అవసరం లేదు.",
                "Divide by twenty-five అంటే four తో multiply చేసి hundred తో divide చేయడం. Seventeen fifty times four seven thousand, two zeroes తీసేస్తే answer seventy.",
                "div_25", 1.4, "click"
            ),
            L(
                "Level 3 Decimal Divide: 4,200 ÷ 0.75 = ? ఇక్కడ trick: 0.75 అంటే fraction లో 3/4! కాబట్టి ÷(3/4) అంటే ×(4/3) చేయడమే -> (4,200 ÷ 3) × 4 = 1,400 × 4 = 5,600 ✓!",
                "Four thousand two hundred divided by zero point seven five. Zero point seven five అంటే fraction లో three fourths. కాబట్టి divide చేసే బదులు flip చేసి four thirds తో multiply చేయండి. Fourteen hundred times four equals five thousand six hundred.",
                "div_075", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Percentages లో 3 golden hacks ఒక్కొక్కటిగా చూద్దాం. Hack 1 (Swap Rule): A% of B = B% of A — ఎందుకు? ఎందుకంటే (A/100)×B అన్నా (B/100)×A అన్నా multiplication order ఒక్కటే!",
                "ఇప్పుడు percentages లో three hacks. Hack one, swap rule: A percent of B equals B percent of A. ఎందుకంటే both give A times B divided by one hundred. కాబట్టి numbers ని మన ఇష్టమున్నట్టు swap చేసుకోవచ్చు.",
                "pct_swap", 1.3, "pop"
            ),
            L(
                "Trace Swap: 8% of 50 అంటే కష్టం — అదే 50% of 8 (సగం!) = 4 ✓! అలాగే 36% of 250 = 250% of 36 = 2.5 × 36 (72 + 18) = 90 ✓!",
                "Example: eight percent of fifty చేయాలంటే fifty percent of eight అంటే half, directly four. అలాగే thirty-six percent of two fifty అంటే two fifty percent of thirty-six, two point five times thirty-six equals ninety.",
                "pct_swap", 1.4, "click"
            ),
            L(
                "Hack 2 (10% + 1% Building Blocks): ఏ % అయినా 10% (ఒక place decimal shift) ఇంకా 1% తో తయారు చేయండి! 18% of 350 -> 10% = 35, 1% = 3.5 -> 8×3.5 = 28 -> 35 + 28 = 63 ✓! అలాగే 14% of 450 = 45 + 18 = 63 ✓!",
                "Hack two, ten percent అండ్ one percent blocks. Eighteen percent of three fifty లో ten percent thirty-five, eight times three point five equals twenty-eight, total sixty-three. అలాగే fourteen percent of four fifty equals forty-five plus eighteen, sixty-three.",
                "pct_split", 1.5, "click"
            ),
            L(
                "Hack 3 (Fraction Table Instant Hit): 12.5% = 1/8, 37.5% = 3/8, 62.5% = 5/8 కనిపించగానే fraction తో cut చేయండి!",
                "Hack three, మీ fraction table: twelve point five is one eighth, thirty-seven point five is three eighths, sixty-two point five is five eighths.",
                "pct_frac", 1.2, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 12.5% of 480,   2) 62.5% of 320,   3) 18% of 650.",
                "Pause and try. Solve twelve point five percent of four eighty, sixty-two point five percent of three twenty, అండ్ eighteen percent of six fifty.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 480 ÷ 8 = 60 ✓!",
                "Answer one: four eighty divided by eight equals sixty.",
                "ans_1", 1.0, "chime"
            ),
            L(
                "Answer 2: (5/8) × 320 = 5 × 40 = 200 ✓!",
                "Answer two: five eighths of three twenty equals two hundred.",
                "ans_2", 1.0, "chime"
            ),
            L(
                "Answer 3: 10% (65) + 8% (8 × 6.5 = 52) = 117 ✓!",
                "Answer three: sixty-five plus fifty-two equals one seventeen.",
                "ans_3", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 14: MODULE 2B EXAM LINK (1 QUESTION AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v2_14_exam_link_2b",
        "title": "Exam Link 2B: Solving 5 Real IBPS Questions (1 by 1)",
        "category": "MODULE 2B • REAL EXAM TRACES",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు 2A Memory + 2B Fast Methods కలిపి 5 real exam questions ఒక్కొక్కటిగా ఎంత calm గా ఇంకా fast గా చేయవచ్చో step by step చూడండి.",
                "ఇప్పుడు two A memory ఇంకా two B fast methods కలిపి five exam questions ఒక్కొక్కటిగా ఎలా speed గా solve చేయాలో చూద్దాం.",
                "intro", 1.1
            ),
            L(
                "Exam Q1: 25 × 36 ÷ 15 + 14² = ? Paper పై 25×36 multiply చేస్తూ time waste చేయకండి!",
                "Question one: twenty-five times thirty-six divided by fifteen plus fourteen squared. Twenty-five ని hundred over four లా చూడండి.",
                "q1_q", 1.2, "pop"
            ),
            L(
                "25 × 36 = 3,600 ÷ 4 = 900 -> 900 ÷ 15 = 60 -> 14² = 196 -> 60 + 196 = 256 ✓! (కేవలం 18 seconds లో finished!)",
                "Twenty-five times thirty-six అంటే three six hundred divided by four, nine hundred. Divided by fifteen sixty. Plus fourteen squared one ninety-six equals two fifty-six.",
                "q1_ans", 1.4, "chime"
            ),
            L(
                "Exam Q2: 12.5% of 480 + 62.5% of 320 = ? మన Fraction table వెంటనే use చేయండి!",
                "Question two: twelve point five percent of four eighty plus sixty-two point five percent of three twenty. Decimals చూసి భయపడకండి.",
                "q2_q", 1.2, "pop"
            ),
            L(
                "12.5% = 1/8 -> 480 ÷ 8 = 60. ఇంకా 62.5% = 5/8 -> 5 × 40 = 200 -> 60 + 200 = 260 ✓!",
                "One eighth of four eighty sixty, plus five eighths of three twenty two hundred, equals two sixty.",
                "q2_ans", 1.4, "chime"
            ),
            L(
                "Exam Q3: 4/5 of 350 + 36% of 250 = ? ఎప్పుడూ 36% of 250 difficult అనిపిస్తే Swap rule వాడండి!",
                "Question three: four fifths of three fifty plus thirty-six percent of two fifty. ఇక్కడ percentage swap trick apply చేయండి.",
                "q3_q", 1.2, "pop"
            ),
            L(
                "4 × (350÷5) = 4 × 70 = 280, ఇంకా 250% of 36 = 2.5 × 36 = 90 -> 280 + 90 = 370 ✓!",
                "Four fifths of three fifty two eighty, ఇంకా two fifty percent of thirty-six equals ninety. Sum three seventy.",
                "q3_ans", 1.4, "chime"
            ),
            L(
                "Exam Q4 (DI % Growth): DI లో Revenue 480 Cr నుండి 600 Cr అయింది — Percentage Rise ఎంత?",
                "Question four, D I percent rise: revenue four eighty నుండి six hundred కి పెరిగింది. ఎప్పుడూ change divided by base తీసుకోవాలి.",
                "q4_q", 1.2, "pop"
            ),
            L(
                "Increase = 600 − 480 = 120. Ratio = 120 / 480 = 1/4 -> Table నుండి direct 25% ✓! Division లేకుండా instant answer.",
                "Increase one twenty, base four eighty కాబట్టి ratio one fourth, direct గా twenty-five percent.",
                "q4_ans", 1.4, "chime"
            ),
            L(
                "Bonus Q5 (Mains Level): 17.5% of 640 + 3/8 of 480 − 12² = ? దీన్ని కూడా mental గా break చేద్దాం.",
                "Bonus Mains question five: seventeen point five percent of six forty plus three eighths of four eighty minus twelve squared.",
                "q5_q", 1.2, "pop"
            ),
            L(
                "17.5% = 7 × 2.5% (= 7/40) -> 7 × (640÷40) = 7 × 16 = 112. ఇంకా 3/8 × 480 = 180. 112 + 180 − 144 = 148 ✓! ఒక్క rough column లేకుండా solved.",
                "Seventeen point five percent అంటే seven times two point five percent, seven times sixteen one twelve. Three eighths of four eighty one eighty, minus one forty-four equals one forty-eight.",
                "q5_ans", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 15: MODULE 2B WRAP -> ENTERING 2C
    # ------------------------------------------------------------------
    {
        "id": "v2_15_transition_2c",
        "title": "Module 2B Wrap & Entering Module 2C",
        "category": "MODULE 2B → 2C BRIDGE",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Awesome! ఇక్కడితో Part 2B లో మీరు calculation speed ని double చేశారు — Left-to-right add, 5/25/125, ×11, Fast Div, & % Hacks అన్నీ step-by-step lock అయ్యాయి.",
                "Great work. Part two B తో మీ calculation speed already double అయింది. Left-to-right addition, base shortcuts, eleven multiply, ఇంకా percentage hacks అన్నీ clear అయ్యాయి.",
                "done_2b", 1.3, "click"
            ),
            L(
                "Companion Worksheet Level 2 లో ఉన్న 30 questions ని రోజుకు 10 చొప్పున solve చేసి, ప్రతి slip ని మీ mistake notebook లో తప్పకుండా note చేయండి.",
                "Companion worksheet level two లో thirty questions ఉన్నాయి. రోజుకు ten questions solve చేసి ప్రతి mistake ని note చేయండి.",
                "homework", 1.3, "pop"
            ),
            L(
                "ఇప్పుడు final & strongest Module 2C లోకి వెళ్తున్నాం: 3-second Quick Squares, 2-Digit Cross Product, Estimation & Digit-Sum Check, ఇంకా marks కాపాడే 10 deadly Exam Traps!",
                "ఇప్పుడు final module two C లోకి వెళ్తున్నాం. ఇక్కడ quick squares, two-digit cross multiply, estimation checks, ఇంకా marks కాపాడే ten traps ఒక్కొక్కటిగా నేర్చుకుందాం.",
                "next_2c", 1.5, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 16: ALL 4 FAST SQUARING TECHNIQUES (ONE RULE AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v2_16_fast_squares",
        "title": "4 Fast Squaring Systems: 1 Technique at a Time",
        "category": "MODULE 2C • ADVANCED SQUARES",
        "accent": GOLD,
        "lead": 0.8,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Part 2C! 30 దాటిన తర్వాత 125 వరకు ఏ number నైనా 3 seconds లో square చేయడానికి 4 smart systems ఉన్నాయి — ప్రతి ఒక్కటి ఎందుకు పని చేస్తుందో logic చూస్తూ నిదానంగా నేర్చుకుందాం.",
                "Welcome to Part two C. Thirty దాటిన తర్వాత ఏ big number నైనా three seconds లో square చేసే four smart techniques ఉన్నాయి. ప్రతి దాని algebra reason చూస్తూ నిదానంగా నేర్చుకుందాం.",
                "what_sys", 1.3, "piano_note"
            ),
            L(
                "Technique 1 — 5 తో end అయ్యే numbers: 5 కి ముందు ఉన్న digits (n) ని దాని next number (n+1) తో multiply చేసి, చివర 25 అతికించండి! ఉదా: 75² -> 7×8 = 56 | 25 = 5,625 ✓!",
                "Technique one, ending in five. Five ముందు ఉన్న digit n ని దాని next number తో multiply చేసి చివర twenty-five పెట్టండి. Seventy-five squared అంటే seven times eight fifty-six, పక్కన twenty-five, five thousand six twenty-five.",
                "r5_rule", 1.4, "click"
            ),
            L(
                "ఇది ఎందుకు exact గా పని చేస్తుంది? Algebra proof: (10n + 5)² = 100n(n+1) + 25! అంటే last two digits ఎప్పుడూ 25, ముందు digits ఎప్పుడూ n(n+1)! కాబట్టి 95² = 9×10 | 25 = 9,025 ✓, ఇంకా 145² = 14×15 | 25 = 21,025 ✓!",
                "Algebra proof చూడండి: ten n plus five whole squared equals one hundred n into n plus one, plus twenty-five. చివరి two digits always twenty-five. Ninety-five squared nine thousand twenty-five, ఇంకా one forty-five squared twenty-one thousand twenty-five.",
                "r5_proof", 1.5, "pop"
            ),
            L(
                "Technique 2 — 50 దగ్గర squares (Base 25 ఎందుకు వస్తుంది?): Proof చూడండి: (50 + d)² = 2,500 + 100d + d² = (25 + d)×100 + d²! అందుకే base 25 నుండి gap d add లేదా subtract చేసి, చివరి 2 digits లో d² పెట్టండి.",
                "Technique two, fifty దగ్గర squares లో base twenty-five ఎందుకు వాడుతామో proof చూడండి: fifty plus d whole squared expand చేస్తే twenty-five hundred plus hundred d plus d squared. కాబట్టి front digits ఎప్పుడూ twenty-five plus d, చివరి two digits d squared.",
                "r50_rule", 1.4, "click"
            ),
            L(
                "Trace: 53² (d = +3) -> (25+3) | 09 = 2,809 ✓! 48² (d = −2) -> (25−2) | 04 = 2,304 ✓! (Single digit square కి ముందు 0 పెట్టుకోవడం మర్చిపోకండి).",
                "Examples trace: fifty-three squared అంటే twenty-five plus three twenty-eight, zero nine, two eight zero nine. Forty-eight squared అంటే twenty-five minus two twenty-three, zero four, two three zero four.",
                "r50_rule", 1.5, "click"
            ),
            L(
                "Technique 3 — 100 దగ్గర squares (Why Number + d?): (100 + d)² = 10,000 + 200d + d² = (100 + 2d)×100 + d² = (Number + d) | d²! కాబట్టి number కి నేరుగా gap d add చేసి చివర d² పెట్టండి!",
                "Technique three, one hundred దగ్గర squares లో number ప్లస్ gap d ఎందుకు వస్తుంది? Hundred plus d whole squared లో hundred plus two d ఉంటుంది, అదే original number కి gap d ఇంకోసారి add చేయడం.",
                "r100_rule", 1.4, "click"
            ),
            L(
                "Trace: 104² (d = +4) -> (104+4) | 16 = 10,816 ✓! 92² (d = −8) -> (92−8) | 64 = 8,464 ✓!",
                "Trace: one zero four squared అంటే one zero four plus four, one zero eight sixteen. Ninety-two squared అంటే ninety-two minus eight eighty-four, sixty-four.",
                "r100_rule", 1.4, "click"
            ),
            L(
                "Technique 4 — Universal Method (ఏ number కైనా!): a² − b² = (a − b)(a + b) నుంచే -> a² = (a − b)(a + b) + b²! దగ్గర్లోని zero number వచ్చేలా b ఎంచుకోండి: 77² (b=3) -> 74 × 80 + 9 = 5,920 + 9 = 5,929 ✓!",
                "Technique four, ఏ number కైనా universal method: a minus b times a plus b plus b squared. Clean zero వచ్చేలా gap b ఎంచుకోండి. Seventy-seven squared కోసం b three తీసుకుంటే seventy-four times eighty, five nine twenty, plus nine equals five thousand nine twenty-nine.",
                "runiv_rule", 1.6, "pop"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 95²,   2) 53²,   3) 104²,   4) 77².",
                "Pause and try. Solve ninety-five squared, fifty-three squared, one zero four squared, అండ్ seventy-seven squared.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answers check: 1) 95² -> 9×10 | 25 = 9,025 ✓,   2) 53² -> (25+3) | 09 = 2,809 ✓,",
                "Answers check: ninety-five squared అంటే nine times ten ninety, twenty-five, nine thousand twenty-five. Fifty-three squared అంటే twenty-five plus three twenty-eight, zero nine, two eight zero nine.",
                "ans_1", 1.3, "chime"
            ),
            L(
                "3) 104² -> (104+4) | 16 = 10,816 ✓,   4) 77² -> 74 × 80 + 9 = 5,929 ✓!",
                "One zero four squared అంటే one zero eight, sixteen, ten thousand eight sixteen. ఇంకా seventy-seven squared అంటే seventy-four times eighty plus nine, five thousand nine twenty-nine.",
                "ans_4", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 17: SPECIAL PRODUCTS (DIFF OF SQUARES -> CROSS -> BASE-100)
    # ------------------------------------------------------------------
    {
        "id": "v2_17_special_products",
        "title": "3 One-Line Multiplication Tools (Step-by-Step)",
        "category": "MODULE 2C • SPECIAL PRODUCTS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు large 2-digit multiplication ని school method లా 3 rows రాయకుండా single line లో finish చేసే 3 special tools ఒక్కొక్కటిగా నేర్చుకుందాం.",
                "ఇప్పుడు two-digit multiplication ని one line లో finish చేసే three power tools ఒక్కొక్కటిగా చూద్దాం.",
                "what_sp", 1.1
            ),
            L(
                "Tool 1 — Difference of Squares: రెండు numbers ఒక clean round number కి సమాన దూరంలో ఉంటే a² − b²! Trace 46 × 54 (మధ్య 50, gap 4): 50² − 4² = 2,500 − 16 = 2,484 ✓!",
                "Tool one, difference of squares. Forty-six ఇంకా fifty-four కి middle fifty కాబట్టి fifty squared minus four squared, two thousand five hundred minus sixteen, two thousand four eighty-four.",
                "tool1_diff", 1.4, "click"
            ),
            L(
                "అదే విధంగా 38 × 42 = 40² − 2² = 1,596 ✓! Tough exam check: (48² − 42²) ÷ 18 = (90 × 6) ÷ 18 = 540 ÷ 18 = 30 ✓!",
                "అలాగే thirty-eight times forty-two fifteen ninety-six. ఇంకా forty-eight squared minus forty-two squared divided by eighteen equals ninety times six divided by eighteen, thirty.",
                "tool1_tough", 1.4, "pop"
            ),
            L(
                "Tool 2 — Universal 2-Digit Cross Method: (10a+b)(10c+d) ని expand చేస్తే ac(100) + (ad+bc)10 + bd వస్తుంది! అందుకే ఏ 2-digit multiplication అయినా Vertical Units, Cross Sum, Vertical Tens అని 3 steps లో అవుతుంది.",
                "Tool two, ఏ two-digit numbers కైనా cross method. Why does it work? Algebra లో ten a plus b times ten c plus d expand చేస్తే, right నుండి units b d, middle cross sum a d plus b c, ఇంకా left tens a c వస్తాయి.",
                "tool2_concept", 1.4, "click"
            ),
            L(
                "Trace 23 × 47 — Step 1 (Vertical Units): చివరి digits 3 × 7 = 21 -> 1 రాసి, 2 పక్కన carry పెట్టుకోండి!",
                "Twenty-three times forty-seven step by step trace చేద్దాం. Step one units: three times seven twenty-one, write one, carry two.",
                "cross_23_s1", 1.3, "click"
            ),
            L(
                "Step 2 (Cross Sum): (2 × 7) + (3 × 4) = 14 + 12 = 26 -> మన carry 2 add చేస్తే 28 -> 8 రాసి, 2 carry పెట్టుకోండి!",
                "Step two cross: two times seven fourteen, plus three times four twelve, equals twenty-six. Carry two add చేస్తే twenty-eight, write eight, carry two.",
                "cross_23_s2", 1.4, "click"
            ),
            L(
                "Step 3 (Vertical Tens): 2 × 4 = 8 -> carry 2 add చేస్తే 10 -> Answer = 1,081 ✓! ఒకే line లో finished.",
                "Step three tens: two times four eight, plus carry two ten. Final answer one thousand eighty-one.",
                "cross_23_ans", 1.4, "chime"
            ),
            L(
                "Fast Practice — 34 × 56: Units 4×6 = 24 (4, c=2) -> Cross 18+20+2 = 40 (0, c=4) -> Tens 15+4 = 19 -> Answer: 1,904 ✓!",
                "ఇంకో practice trace, thirty-four times fifty-six: units four carry two, cross forty zero carry four, tens nineteen. Answer one thousand nine zero four.",
                "cross_34", 1.4, "pop"
            ),
            L(
                "Tool 3 — Base-100 Method (Why it works: (100−a)(100−b) = 100(100−a−b) + ab): Trace 97 × 94 (gaps −3, −6) -> 97 − 6 = 91, 3×6 = 18 -> 9,118 ✓! అలాగే 104 × 107 -> (104+7) | (4×7) = 11,128 ✓!",
                "Tool three, base hundred method. Ninety-seven times ninety-four లో gaps minus three అండ్ minus six. Cross subtract ninety-seven minus six ninety-one, gaps three times six eighteen, సో ninety-one eighteen. One zero four times one zero seven అయితే cross add చేసి one eleven twenty-eight.",
                "tool3_base", 1.6, "click"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 46 × 54,   2) 72 × 46,   3) 98 × 96,   4) 107 × 109.",
                "Pause and try. Forty-six times fifty-four, seventy-two times forty-six, ninety-eight times ninety-six, అండ్ one zero seven times one zero nine.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answers check: 1) 2,484 ✓,   2) 3,312 ✓,",
                "Answers check: two four eight four, three three one two,",
                "ans_1", 1.0, "chime"
            ),
            L(
                "3) 9,408 ✓,   4) 11,663 ✓!",
                "nine four zero eight, ఇంకా eleven thousand six sixty-three.",
                "ans_4", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 18: APPROXIMATION, DIGIT-SUM & LAST-DIGIT VERIFICATION
    # ------------------------------------------------------------------
    {
        "id": "v2_18_estimation_checking",
        "title": "Estimation Speed & 2 Instant Answer Checks",
        "category": "MODULE 2C • APPROXIMATION & VERIFICATION",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక clarity: Approximation questions లో exact decimal answer ఎప్పుడూ అడగరు — Question లో 'approximate value' కనిపించి options దూరంగా ఉన్నప్పుడు friendly clean number కి snap చేసి fast గా option పట్టాలి!",
                "Approximation concept చాలా clear గా అర్థం చేసుకోండి: question లో approximate value అని అడిగినప్పుడు, decimals ని exact గా multiply చేయడం time waste. Friendly clean round numbers కి మార్చి nearest option pick చేయాలి.",
                "what_est", 1.4
            ),
            L(
                "Approx Trace 1: 14.98 × 25.1 − 98.7 ≈ ? దగ్గరి numbers చూడండి: 14.98 ⟶ 15, 25.1 ⟶ 25, ఇంకా 98.7 ⟶ 99! కాబట్టి 15 × 25 − 99 = 375 − 99 = 276 ✓! (Real value ~277 — super close!).",
                "First trace: fourteen point nine eight becomes fifteen, twenty-five point one becomes twenty-five, ninety-eight point seven becomes ninety-nine. Fifteen times twenty-five three seventy-five, minus ninety-nine equals two seventy-six. Real calculator answer కూడా two seventy-seven దగ్గరలో ఉంటుంది.",
                "approx_1", 1.5, "click"
            ),
            L(
                "Approx Trace 2: 7,985 ÷ 39.8 + 24.9 × 7.1 ≈ ? Round: 8,000 ÷ 40 + 25 × 7 = 200 + 175 = 375 ✓! (Options కేవలం 1 లేదా 2 gap లో close ఉంటే మాత్రం rough rounding వద్దు — Video 3 లో దీనిని ఇంకా deep గా చూస్తాం!).",
                "Second trace: eight thousand divided by forty equals two hundred, plus twenty-five times seven one seventy-five, equals three seventy-five. కానీ options చాలా close గా ఉంటే మాత్రం rough గా round చేయకండి.",
                "approx_2", 1.5, "click"
            ),
            L(
                "ఇప్పుడు మీరు చేసిన answer right ఆ wrong ఆ అని 2 seconds లో check చేసే 2 smart Verification Powers చూద్దాం — exam tension లో stupid mistakes ని ఇవి వెంటనే పట్టుకుంటాయి!",
                "ఇప్పుడు మీ answer correct ఆ కాదా అని two seconds లో test చేసే two instant verification tricks చూద్దాం. ఇవి exam tension లో stupid mistakes ని ఆపుతాయి.",
                "what_verify", 1.3, "pop"
            ),
            L(
                "Check 1 — Digit-Sum Check (Casting Out 9s): ఇది ఎందుకు పని చేస్తుంది? ప్రతి number digit-sum దాని 9 remainder లాంటిది! 23 × 47 = 1,081 right ఆ? 2+3 = 5, 4+7 = 11 -> 1+1 = 2. Multiply: 5 × 2 = 10 -> 1. Answer 1+0+8+1 = 10 -> 1! Left = Right కాబట్టి Confirmed ✓!",
                "Check one, digit sum check. ప్రతి number digit sum దాని remainder with nine కాబట్టి, multiplication ముందు ఇంకా తర్వాత digit sum match అవ్వాలి. Twenty-three digit sum five, forty-seven digit sum two. Five times two ten, digit sum one. Answer one zero eight one digit sum కూడా one. Exact match.",
                "digit_sum", 1.6, "click"
            ),
            L(
                "Check 2 — Last-Digit Elimination Check: Options last digits వేర్వేరుగా ఉన్నప్పుడు 37 × 43 మొత్తం multiply చేయకండి — కేవలం 7 × 3 = 21 అంటే ending digit 1 రావాలి. Options లో 1,590, 1,591, 1,622 ఉంటే -> 1,591 ✓ direct lock!",
                "Check two, last digit check. Thirty-seven times forty-three లో seven times three twenty-one కాబట్టి ending one తో ఉండాలి. Options లో ఒకటే one తో end అయితే, complete multiply చేయకుండానే one thousand five ninety-one pick చేయవచ్చు.",
                "last_digit", 1.5, "pop"
            ),
            L(
                "Bonus Tough Series: 5, 6, 14, 45, 184, ? ముందు numbers ఎంత fast గా పెరుగుతున్నాయో గమనించండి (5 నుండి 184!) — ఇలా fast గా పెరిగితే multiplication + addition pattern అని అర్థం! Trace: ×1 + 1,  ×2 + 2,  ×3 + 3,  ×4 + 4!",
                "Bonus tough series: five, six, fourteen, forty-five, one eighty-four, next ఏంటి? Numbers ఇంత fast గా jump అవుతుంటే multiply అండ్ add pattern అని catch చేయాలి. Pattern times one plus one నుండి times four plus four వరకు వెళ్తోంది.",
                "series_q", 1.4, "click"
            ),
            L(
                "కాబట్టి Next Term = 184 × 5 + 5 -> 184 × 5 అంటే half of 1,840 = 920 -> 920 + 5 = 925 ✓!",
                "Next term one eighty-four times five అంటే nine twenty, plus five equals nine twenty-five.",
                "series_ans", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 19: EXAM TRAPS 1 TO 5 (1 TRAP AT A TIME: WRONG -> WHY & FIX)
    # ------------------------------------------------------------------
    {
        "id": "v2_19_traps_part1",
        "title": "Exam Traps 1 to 5 (1 at a Time: Mistake First -> Right Fix)",
        "category": "MODULE 2C • TRAP SHIELD (1–5)",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "మంచిగా చదివిన students కూడా exam లో −0.25 ఎక్కడ పోగొట్టుకుంటారో ఆ Top 10 Traps ని ఒక్కొక్కటిగా clear గా చూద్దాం — ముందు తప్పు ఎక్కడ అవుతుంది, తర్వాత Right Fix ఏంటో Traps 1 నుండి 5 వరకు!",
                "బాగా చదివిన students కూడా exam pressure లో marks ఎక్కడ పోగొట్టుకుంటారో ఆ ten traps ని ఒక్కొక్కటిగా clear గా చూద్దాం. ముందు traps one to five.",
                "intro", 1.2
            ),
            L(
                "Trap 1: 24 ÷ 4 × 3 = ? తప్పుగా చాలా మంది 'M before D' అనుకుని ముందు 4 × 3 = 12 చేసి 24 ÷ 12 = 2 అని mark చేస్తారు ❌!",
                "Trap one: twenty-four divided by four times three. చాలా మంది multiply ముందు చేసి four times three twelve, సో twenty-four divided by twelve two అని wrong tick చేస్తారు.",
                "t1_w", 1.3, "impact"
            ),
            L(
                "Fix 1: ÷ అండ్ × కి equal power ఉంటుంది కాబట్టి strictly Left-to-Right -> (24 ÷ 4) × 3 = 6 × 3 = 18 ✓!",
                "Right fix: division అండ్ multiplication equal కాబట్టి strictly left నుండి right వెళ్ళాలి. Twenty-four divided by four six, times three equals eighteen.",
                "t1_r", 1.3, "chime"
            ),
            L(
                "Trap 2: −4² vs (−4)². Bracket లేని −4² ని కూడా +16 అవుతుందని చాలా మంది తప్పు చేస్తారు ❌!",
                "Trap two: bracket లేని minus four squared ని కూడా plus sixteen అనుకుని minus zero point two five పోగొట్టుకుంటారు.",
                "t2_w", 1.2, "impact"
            ),
            L(
                "Fix 2: Bracket లేకపోతే power కేవలం 4 కి మాత్రమే (minus బయట ఉంటుంది) -> −(4²) = −16 ✓! (−4)² ఉంటేనే +16 ✓!",
                "Right fix: bracket లేకపోతే square కేవలం four కి మాత్రమే, minus బయట ఉంటుంది, సో minus sixteen. Bracket ఉంటేనే minus four whole squared equals plus sixteen.",
                "t2_r", 1.4, "chime"
            ),
            L(
                "Trap 3: 60 ÷ 6 ÷ 2 = ? వెనుక నుండి 6 ÷ 2 = 3 చేసి 60 ÷ 3 = 20 అనకండి ❌!",
                "Trap three: sixty divided by six divided by two లో back నుండి divide చేసి twenty అని wrong చేయకండి.",
                "t3_w", 1.2, "impact"
            ),
            L(
                "Fix 3: Chain ÷ లో ఎప్పుడూ Left-to-Right వెళ్ళాలి (లేదా denominators multiply చేయండి) -> (60 ÷ 6) ÷ 2 = 10 ÷ 2 = 5 ✓!",
                "Right fix: chain division లో ఎప్పుడూ left to right వెళ్ళాలి. Sixty divided by six ten, ten divided by two equals five.",
                "t3_r", 1.3, "chime"
            ),
            L(
                "Trap 4: 0.5 × 0.5 = ? తొందరలో ఒక place మాత్రమే పెట్టి 2.5 లేదా తప్పుగా 0.025 అని పెట్టడం ❌!",
                "Trap four: zero point five times zero point five ని hurry లో two point five లేదా zero point zero two five అని పెట్టకండి.",
                "t4_w", 1.2, "impact"
            ),
            L(
                "Fix 4: Total decimal places count చేయండి (1 + 1 = 2 places, 5×5 = 25) -> 0.25 ✓!",
                "Right fix: points లేకుండా five times five twenty-five, total two decimal places కాబట్టి exact zero point two five.",
                "t4_r", 1.3, "chime"
            ),
            L(
                "Trap 5: 1/2 + 1/3 = ? ఎప్పుడూ tops & bottoms direct గా add చేసి 2/5 అనకండి ❌! Fractions లో denominators వేరుగా ఉన్నప్పుడు అలా add చేయలేము.",
                "Trap five: one half plus one third ని top అండ్ bottom direct add చేసి two fifths అని రాయకండి. Denominators different ఉన్నప్పుడు direct addition అస్సలు work అవ్వదు.",
                "t5_w", 1.3, "impact"
            ),
            L(
                "Fix 5: Common denominator (LCM = 6) తీసుకోండి -> (3 + 2) / 6 = 5/6 ✓!",
                "Right fix: L C M six తీసుకొని three sixths plus two sixths equals five sixths.",
                "t5_r", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 20: EXAM TRAPS 6 TO 10 (1 TRAP AT A TIME: WRONG -> WHY & FIX)
    # ------------------------------------------------------------------
    {
        "id": "v2_20_traps_part2",
        "title": "Exam Traps 6 to 10 (Powers, Base Shift & Time Ego)",
        "category": "MODULE 2C • TRAP SHIELD (6–10)",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు remaining Traps 6 నుండి 10 ఒక్కొక్కటిగా చూద్దాం — ఇవి Powers, Percentage Base Shift & Exam Time Discipline పై మీ score ని కాపాడుతాయి.",
                "ఇప్పుడు remaining traps six to ten ఒక్కొక్కటిగా చూద్దాం. ఇవి powers, percentage base shift ఇంకా time management లో easy marks కాపాడుతాయి.",
                "intro", 1.2
            ),
            L(
                "Trap 6: 2³ × 2² = ? మధ్యలో × ఉంది కదా అని bases multiply చేసి 4⁵ రాసేయడం ❌!",
                "Trap six: two cubed times two squared ని bases multiply చేసి four power five అని wrong రాసేస్తారు.",
                "t6_w", 1.2, "impact"
            ),
            L(
                "Fix 6: Base same ఉంటే base ని అస్సలు change చేయకండి — powers మాత్రమే add చేయాలి -> 2^(3+2) = 2⁵ = 32 ✓!",
                "Right fix: base same ఉంటే base అలాగే ఉంచి powers మాత్రమే add చేయాలి. Two power five equals thirty-two.",
                "t6_r", 1.3, "chime"
            ),
            L(
                "Trap 7 (Successive % Base Shift Trap): ఒక salary లేదా price ని +25% పెంచి మళ్ళీ −25% తగ్గిస్తే తిరిగి అదే 100 వస్తుందని అనుకోవడం ❌!",
                "Trap seven, చాలా important: ఒక price ని twenty-five percent పెంచి మళ్ళీ twenty-five percent తగ్గిస్తే తిరిగి same hundred వస్తుందనుకోవడం big trap.",
                "t7_w", 1.3, "impact"
            ),
            L(
                "Fix 7: 100 -> +25% = 125. ఇప్పుడు తగ్గే −25% అనేది 125 మీద కట్ అవుతుంది (−31.25) -> 125 − 31.25 = 93.75! అంటే Net 6.25% loss ✓!",
                "Right fix: first step one hundred నుండి one twenty-five అవుతుంది. Second minus twenty-five percent కొత్త base one twenty-five మీద పడుతుంది, so final answer ninety-three point seven five, అంటే six point two five percent net loss.",
                "t7_r", 1.5, "chime"
            ),
            L(
                "Trap 8: 99 × 99 చూసి పొరపాటున 100² − 1² = 9,999 అనుకోవడం ❌! Difference of squares ఒకే number కి కాకుండా (100+1)(100−1) లా opposite sides ఉన్నప్పుడే వస్తుంది.",
                "Trap eight: ninety-nine times ninety-nine ని hundred squared minus one అనుకుని wrong చేయకండి. Difference of squares opposite gaps ఉన్నప్పుడు మాత్రమే పని చేస్తుంది.",
                "t8_w", 1.3, "impact"
            ),
            L(
                "Fix 8: ఇది 99² = (100 − 1)² = 10,000 − 200 + 1 = 9,801 ✓! (లేదా Near-100 rule: 99−1 | 01 = 9,801 ✓).",
                "Right fix: ninety-nine squared కోసం near hundred method వాడితే ninety-nine minus one ninety-eight, zero one, nine thousand eight hundred one.",
                "t8_r", 1.3, "chime"
            ),
            L(
                "Trap 9: Options 398, 401, 404 లా చాలా close ఉన్నప్పుడు Approximation లో rough గా round చేయడం ❌!",
                "Trap nine: options కేవలం two or three gap లో close ఉన్నప్పుడు rough గా round చేయకండి.",
                "t9_w", 1.2, "impact"
            ),
            L(
                "Fix 9: Tight options ఉన్నప్పుడు half-step close rounding లేదా exact calculation వాడండి ✓!",
                "Right fix: Calculate చేసే ముందే options distance చూసి tight options లో careful గా solve చేయండి.",
                "t9_r", 1.3, "chime"
            ),
            L(
                "Trap 10 (Time Ego): 'ఈ sum నాకు రాదా?' అనే ego తో 60 seconds దాటినా వదలకుండా అక్కడే stuck అవ్వడం ❌!",
                "Trap ten, time ego: ఒక్క question దగ్గర sixty seconds దాటినా వదలక అక్కడే time మొత్తం waste చేయడం.",
                "t10_w", 1.2, "impact"
            ),
            L(
                "Fix 10: 60s దాటితే వెంటనే SKIP! ఆ 1 minute లో పక్కన ఉన్న 3 easy marks grab చేస్తేనే selection వస్తుంది ✓!",
                "Right fix: sixty seconds దాటితే వెంటనే skip చేసి next three easy questions grab చేయండి. Smart skipping wins exams.",
                "t10_r", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 21: REAL EXAM ATTEMPT STRATEGY & 5 MASTERY GATES
    # ------------------------------------------------------------------
    {
        "id": "v2_21_exam_strategy_gates",
        "title": "Exam Attempt Order & 5 Mastery Gates (Worksheet)",
        "category": "MODULE 2C • EXAM EXECUTION & TEST",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Exam hall లో speed ఎంత ఉన్నా సరైన Attempt Order లేకపోతే score ఆగిపోతుంది! ఎప్పుడూ Question 1 నుండి వరుసగా lengthy word problems లో ఇరుక్కోకండి.",
                "Exam hall లో marks పెరగాలంటే smart attempt order చాలా important. Question one నుండి వరుసగా tough sums లో చిక్కుకోకండి.",
                "what_order", 1.3
            ),
            L(
                "Step 1 (First 5 mins — Momentum Builders): ముందు Simplification, Approximation, ఇంకా Number Series pick చేయండి! ఇవి 15–30 seconds లో easy marks ఇచ్చి confidence పెంచుతాయి.",
                "Step one, first five minutes లో quick calculation blocks — simplification, approximation, ఇంకా number series చేయండి. ఇవి easy marks ఇచ్చి speed boost చేస్తాయి.",
                "order_cards", 1.4, "click"
            ),
            L(
                "Step 2 (Next Block + Smart Guess Shield): తర్వాత Quadratic Equations & Arithmetic చేయండి, lengthy DI చివరిలో చూడండి. Important: కనీసం 2 options eliminate అయితేనే guess చేయండి, లేదంటే negative −0.25 తగులుతుంది!",
                "Step two, ఆ తర్వాత quadratic equations, arithmetic ఇంకా lengthy D I చేయండి. Blind guessing చేయకండి, కనీసం two options eliminate అయితేనే tick చేయండి.",
                "guess_rule", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Video 3 కి వెళ్ళే ముందు మీ 100-Question Companion Worksheet లో ఈ 5 Mastery Gates pass అవ్వాలి — ప్రతి gate మీ real readiness check:",
                "Video three కి వెళ్ళే ముందు మీ one hundred questions companion worksheet లో ఈ five mastery gates తప్పకుండా pass అవ్వాలి.",
                "gates_intro", 1.2, "click"
            ),
            L(
                "Gate 1 (Level 1 Basics): 18/20 score ఇంకా 2-second memory recall. Gate 2 (Level 2 Exam Methods): 26/30 score.",
                "Gate one basics: eighteen out of twenty score with quick two-second recall. Gate two exam methods: twenty-six out of thirty.",
                "gates_12", 1.3, "pop"
            ),
            L(
                "Gate 3 (Level 3 Tough): 16/20. Gate 4 (Level 4 Traps): 9/10. Gate 5 (Level 5 Timed Test): 15 Minutes లో కనీసం 17/20!",
                "Gate three tough level: sixteen out of twenty. Gate four traps shield: nine out of ten. Gate five fifteen-minute timed test: minimum seventeen out of twenty.",
                "gates_345", 1.4, "pop"
            ),
            L(
                "ఒకవేళ ఏ gate లో అయినా తక్కువ వస్తే అస్సలు stress అవ్వకండి — ఆ weak topic ని మళ్ళీ చూసి 2 extra days practice చేసి pass అవ్వండి. Consistency మిమ్మల్ని topper ని చేస్తుంది!",
                "ఏ gate అయినా miss అయితే భయపడకండి. ఆ weak topic పై two extra days practice చేసి మళ్ళీ clear చేయండి. Daily consistency మిమ్మల్ని ఖచ్చితంగా topper ని చేస్తుంది.",
                "mindset", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 22: 10-DAY PLAN, MISTAKE LOG & VIDEO 3 PREVIEW
    # ------------------------------------------------------------------
    {
        "id": "v2_22_roadmap_outro",
        "title": "10-Day Mastery Plan, Mistake Log & Next Video 3",
        "category": "MODULE 2C • ACTION PLAN & OUTRO",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 10.0,
        "lines": [
            L(
                "ఈ మొత్తం Video 2 (2A + 2B + 2C) ని stress లేకుండా master చేయడానికి clear 10-Day Action Plan follow అవ్వండి. Days 1–3: Part 2A + Level 1 (20 Qs).",
                "ఈ complete Video two ని rush లేకుండా master చేయడానికి clear ten-day action plan follow అవ్వండి. Days one to three, part two A memory base ఇంకా level one.",
                "d1", 1.2, "pop"
            ),
            L(
                "Days 4–6: Part 2B + Level 2 (30 Qs) — Left-to-right add, 5/25/125, ×11 & % hacks.",
                "Days four to six, part two B fast methods అండ్ level two thirty questions.",
                "d2", 1.2, "click"
            ),
            L(
                "Days 7–9: Part 2C + Levels 3 & 4 (30 Qs) — Cross multiply, Fast squares & all 10 Traps.",
                "Days seven to nine, part two C advanced squares, cross multiply, అండ్ all ten traps.",
                "d3", 1.2, "click"
            ),
            L(
                "Day 10: Level 5 Timed Mastery Test (15 Mins లో ≥ 17/20) — ఈ score వస్తేనే Video 3 లో అడుగుపెట్టండి!",
                "Day ten, fifteen-minute timed mastery test with minimum seventeen out of twenty. ఆ తర్వాతే full confidence తో video three లోకి వెళ్ళండి.",
                "d4", 1.3, "click"
            ),
            L(
                "రోజూ మీ Mistake Notebook లో తప్పకుండా 4 columns పెట్టండి: 1) Question, 2) Wrong Answer, 3) Right Answer, 4) Reason (Memory / Method / Slip). ప్రతి weekend చదవండి.",
                "మీ mistake notebook లో ప్రతి తప్పుకి four columns రాయండి: question, wrong answer, right answer, ఇంకా reason — memory mistake ఆ, method error ఆ, లేక careless slip ఆ అని. ప్రతి weekend revise చేయండి.",
                "notebook", 1.4, "pop"
            ),
            L(
                "Next Video 3 లో మనం ఇక్కడ build చేసిన Memory + Fast Methods అన్నీ Real Exam Simplification & Approximation Patterns లో apply చేస్తాం!",
                "Next video, Video three లో మనం ఇక్కడ నేర్చుకున్న skills అన్నిటినీ real exam simplification అండ్ approximation questions పై apply చేస్తాం.",
                "next_v3", 1.4, "chime"
            ),
            L(
                "Companion Worksheet లోని 100 questions download చేసి ఇవాళే step by step start చేయండి. Take care — Video 3 లో కలుద్దాం!",
                "One hundred questions companion worksheet download చేసి ఇవాళే step by step practice start చేయండి. Take care, Video three లో కలుద్దాం.",
                "end_card", 1.8
            ),
        ],
    },
]

FORBIDDEN_TTS = re.compile(r"[0-9%₹$×÷²³√∛°+−=<>]")
TELUGU_NUMS = re.compile(r"(ఒకటి|రెండు|మూడు|నాలుగు|అయిదు|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది|వంద|వేయి|లక్ష|కోటి|మొదటి|రెండవ|మూడవ|మూడోది|నాల్గవ)")

total_tokens = 0
total_lines = 0
for s in SCENES:
    for idx, ln in enumerate(s["lines"]):
        bad = FORBIDDEN_TTS.findall(ln["tts"])
        if bad:
            raise ValueError(f"Forbidden char(s) {bad} in {s['id']} line {idx}: {ln['tts']}")
        bad_tel = TELUGU_NUMS.findall(ln["tts"])
        if bad_tel:
            raise ValueError(f"Forbidden Telugu number word(s) {bad_tel} in {s['id']} line {idx}: {ln['tts']}")
        total_tokens += len(ln["tts"].split())
        total_lines += 1

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(SCENES, f, indent=2, ensure_ascii=False)

est_speech_min = (total_tokens * 0.53) / 60.0
est_pause_min = sum(s["lead"] + s["tail"] + sum(l["pause"] for l in s["lines"]) for s in SCENES) / 60.0
print(f"[OK] Wrote {OUT}: {len(SCENES)} scenes, {total_lines} lines, {total_tokens} tokens -> speech~{est_speech_min:.1f}m + pauses~{est_pause_min:.1f}m = ~{est_speech_min + est_pause_min:.1f} mins")
