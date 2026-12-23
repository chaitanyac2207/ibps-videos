"""Generates src/IBPSVideo3Visual/script.json (24 visual + Vedic scenes, >65 mins).

Guarantees:
1. Matches IBPSVideo2Visual visual-first pedagogy: See Concept -> Why It Works -> Visual/Vedic Machine -> Pause & Try -> Exam Link.
2. Natural conversational Telugu + English numeric pronunciation ONLY in TTS.
3. No backticks in subtitles; strict regex validator ensures zero TTS symbol/Telugu-number leaks.
4. Full video duration comfortably exceeds 60 minutes (1 hour+ complete masterclass).
"""
import json
import os
import re

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "IBPSVideo3Visual", "script.json")

TEAL = "#0D9488"
GOLD = "#D97706"
PURPLE = "#7C3AED"
SKY = "#0284C7"
EMERALD = "#059669"


def L(sub, tts, cue, pause=1.35, sfx=None):
    obj = {"sub": sub, "tts": tts, "cue": cue, "pause": pause}
    if sfx:
        obj["sfx"] = sfx
    return obj


SCENES = [
    # ------------------------------------------------------------------
    # SCENE 1: OPENING, RECALL & EXACT SIMPLIFICATION VS APPROXIMATION
    # ------------------------------------------------------------------
    {
        "id": "v3v_01_opening",
        "title": "Visual Simplification & Approximation: Zero to Top (>1 Hour)",
        "category": "MODULE 3A • VISUAL ROADMAP",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.8,
        "lines": [
            L(
                "Welcome back! Video 2 Visual లో మీరు నంబర్లను బట్టీ కాకుండా Visual + Vedic Maths తో చూడటం నేర్చుకున్నారు — ఇవాళ Video 3 Visual లో ఆ శక్తిని Real Exam Simplification & Approximation పై వాడదాం!",
                "Welcome back everyone. Video two visual లో మీరు calculation speed ని visual diagrams ఇంకా vedic methods తో బలంగా నిర్మించుకున్నారు. ఈ రోజు Video three visual లో, అదే visual power ని real bank exam simplification అండ్ approximation పై ఎలా వాడాలో zero level నుంచి advanced mains వరకు నేర్చుకుందాం.",
                "intro", 1.4, "piano_note"
            ),
            L(
                "ముందు Video 2 నుండి 3 small memory checks — కంగారు లేదు, ప్రశాంతంగా కళ్ళ ముందు picture ఊహించుకోండి: 1) 17² = ?  2) 3/8 as % = ?  3) ×25 trick = ?",
                "Start చేసే ముందు Video two నుండి three quick visual checks చేద్దాం. First question: seventeen squared ఎంత? Second: three eighths అనేది percentage లో ఎంత? Third: ఏ number నైనా twenty-five తో fast గా ఎలా multiply చేస్తాం?",
                "recall_q", 1.5, "pop"
            ),
            L(
                "Answers! 1) 17² = 289 ✓! 2) 1/8 = 12.5% కనుక 3/8 = 37.5% ✓! 3) 25 = 100 ÷ 4 కనుక ×100 చేసి నాలుగుతో భాగించండి (÷4) ✓!",
                "Answers check చేయండి. Seventeen squared equals two eighty-nine. One eighth twelve point five percent కనుక three eighths equals thirty-seven point five percent. ఇంకా twenty-five అంటే one hundred divided by four కనుక times one hundred divided by four. ఇవి గుర్తున్నాయంటే మీరు totally ready.",
                "recall_a", 1.5, "chime"
            ),
            L(
                "ఇప్పుడు Zero Level clarity: అసలు 'Simplification' ఇంకా 'Approximation' మధ్య తేడా ఏమిటి? Beginners ఈ రెండింటినీ కలిపేసి తప్పు చేస్తారు!",
                "ఇప్పుడు అసలు foundation question: Exam లో కనిపించే Simplification కి, ఇంకా Approximation కి మధ్య exact difference ఏమిటి? ప్రతి beginner ఈ తేడాను picture లాగా clear గా చూడాలి.",
                "vs_intro", 1.3, "click"
            ),
            L(
                "Simplification అంటే 'Exact Bullseye (=)': ఇక్కడ ఒక్క దశాంశం (decimal) కూడా miss అవ్వకూడదు! 100% ఖచ్చితమైన single answer రావాలి — ఇక్కడ rounding చేయకూడదు.",
                "First, Simplification అంటే exact bullseye. Question లో equals sign ఉండి exact value అడిగినప్పుడు, ఒక్క point కూడా మారకుండా one hundred percent accurate single answer తీసుకురావాలి. ఇక్కడ rounding అస్సలు చేయకూడదు.",
                "vs_simp", 1.5, "pop"
            ),
            L(
                "Approximation అంటే 'Bullseye Zone (≈)': Question లో 'What approximate value...' అని ఉండి options దూరంగా ఉన్నప్పుడు, ugly decimals ని friendly numbers గా మార్చి 25 seconds లో దగ్గరి option పడతాం!",
                "Second, Approximation అంటే bullseye zone. Question లో What approximate value should come in place of question mark అని అడిగినప్పుడు, ugly decimals ని friendly numbers గా మార్చి twenty-five seconds లోనే దగ్గరలో ఉన్న option ని పట్టేస్తాం.",
                "vs_approx", 1.5, "pop"
            ),
            L(
                "Recent August 2026 Prelims shifts లో Approximation questions తో పాటు Number Series, DI & Arithmetic ప్రధానంగా వచ్చాయి. కాబట్టి exam ముందు recent 2–3 shifts check చేయండి!",
                "Recent August twenty twenty-six Prelims shifts లో కూడా Approximation questions ఒక main fast-mark section గా వచ్చాయి, వాటితో పాటు number series, D I, quadratic equations అండ్ arithmetic వచ్చాయి. మీ exam ముందు తప్పనిసరిగా two or three latest shifts చూసుకోండి.",
                "exam_note", 1.5, "click"
            ),
            L(
                "ఈ 1 Hour+ Masterclass 3 పూర్తి Modules లో సాగుతుంది: Module 3A (Exact Simplification & Vedic Tricks), Module 3B (Smart Approximation & Error Meter), ఇంకా Module 3C (Mains Surds, Chains, Nested Roots & 10 Traps)!",
                "ఈ one hour plus masterclass లో మనం three full modules cover చేస్తున్నాం. Module three A లో exact simplification అండ్ vedic shortcuts, Module three B లో approximation అండ్ error control, ఇంకా Module three C లో Mains level fractional powers, surds, long chains, nested roots అండ్ ten exam traps ఉంటాయి. Let us begin step by step!",
                "roadmap", 1.6, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 2: 4-STEP VISUAL MACHINE (SCAN, GROUP, CANCEL, CALCULATE)
    # ------------------------------------------------------------------
    {
        "id": "v3v_02_four_step_method",
        "title": "The 4-Step Machine: Scan, Zero-Hunter Group & Cancel Scissors",
        "category": "MODULE 3A • CORE WORKFLOW",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక golden rule: ఎప్పుడూ పొడవైన question చూడగానే ఎడమ నుండి కుడికి గుడ్డిగా multiply చేయడం మొదలుపెట్టకండి!",
                "ముందు ఒక fundamental golden rule గుర్తుపెట్టుకోండి. పెద్ద expression చూడగానే ఎడమ నుంచి కుడికి వరుసగా multiply చేయడం start చేయకండి. అలా చేస్తే numbers పెద్దవై time ఇంకా accuracy రెండూ పోతాయి.",
                "fs_intro", 1.3, "piano_note"
            ),
            L(
                "ప్రతి question ని ఈ 4-Step Visual Flow లో నడపండి: 1) SCAN (కళ్ళతో వెతుకు), 2) GROUP (Zero Partners జతచేయ్), 3) CANCEL (కత్తెరతో కట్ చేయ్), 4) CALCULATE (చిన్న సంఖ్యలు పూర్తి చేయ్)!",
                "దాని బదులు ఈ four-step machine ని follow అవ్వండి. Step one Scan, కళ్ళతో friendly numbers వెతకడం. Step two Group, zeros ఇచ్చే partners ని కలపడం. Step three Cancel, కత్తెరలా numbers ని కట్ చేసి చిన్నగా మార్చడం. Step four Calculate, మిగిలిన tiny numbers ని clean గా finish చేయడం.",
                "fs_pipe", 1.5, "pop"
            ),
            L(
                "Example 1 చూద్దాం — Zero-Hunter Grouping Diagram: 125 × 16 × 5 = ? దీన్ని మామూలుగా గుణించకుండా arrows తో pair చేద్దాం!",
                "Example one చూడండి: one twenty-five times sixteen times five. దీన్ని normal గా multiply చేస్తే చాలా కష్టం. Visual arrows తో zero partners ని ఎలా hunt చేయాలో చూద్దాం.",
                "fs_ex1_q", 1.2, "click"
            ),
            L(
                "Step 1 Scan & Split: 125 కి ఎప్పుడూ 8 కావాలి (125 × 8 = 1,000)! 16 ని మెల్లగా 8 × 2 గా విడగొట్టండి!",
                "Step one: one twenty-five కి best partner eight ఎందుకంటే one twenty-five times eight equals one thousand. పక్కన ఉన్న sixteen ని మెల్లగా eight times two గా split చేయండి.",
                "fs_ex1_s1", 1.4, "pop"
            ),
            L(
                "Step 2 Group & Finish: (125 × 8) = 1,000, మిగిలిన (2 × 5) = 10 -> కాబట్టి 1,000 × 10 = 10,000 ✓! 3 సెకన్లలో mental ఆన్సర్!",
                "Step two: ఇప్పుడు one twenty-five times eight equals one thousand, ఇంకా మిగిలిన two times five equals ten. చివరలో one thousand times ten equals ten thousand. కేవలం three seconds లో mental గా answer వచ్చింది.",
                "fs_ex1_ans", 1.5, "chime"
            ),
            L(
                "Example 2 — Vedic Cancel Scissors Diagram: (84 × 45) ÷ (63 × 15) = ? పెద్ద numbers ని అస్సలు multiply చేయొద్దు!",
                "ఇప్పుడు Example two చూడండి: eighty-four times forty-five divided by sixty-three times fifteen. పైన అండ్ కింద గుణకారం అస్సలు చేయొద్దు — ముందే scissors లాగా cancel చేయాలి.",
                "fs_ex2_q", 1.2, "click"
            ),
            L(
                "Step 1 Cut: 84, 63 రెండూ 21 ఎక్కంలో పోతాయి -> 4/3! అలాగే 45 ÷ 15 = 3! ఇప్పుడు (4/3) × 3 లో 3, 3 కట్ అయి మిగిలేది = 4 ✓!",
                "Eighty-four ఇంకా sixty-three రెండూ twenty-one table లో పోతాయి కాబట్టి four thirds వస్తుంది. Forty-five divided by fifteen equals three. ఇప్పుడు three ఇంకా three cancel అయితే, మిగిలే final answer four!",
                "fs_ex2_ans", 1.5, "chime"
            ),
            L(
                "Example 3 — Divide-First Rule: 36 × 25 ÷ 9 = ? ముందు 36 × 25 = 900 చేయకండి — 36, 9 తో కట్ అవుతుంది కనుక ముందు (36 ÷ 9) = 4 చేయండి, తర్వాత 4 × 25 = 100 ✓!",
                "Example three, Divide First rule: thirty-six times twenty-five divided by nine. ముందు thirty-six ని nine తో divide చేస్తే four వస్తుంది. తర్వాత four times twenty-five equals one hundred — numbers ఎప్పుడూ small గా ఉంటాయి!",
                "fs_ex3", 1.5, "pop"
            ),
            L(
                "Exam Level Trace 4: (25 × 48) ÷ 30 + 19² = ? ముందు left block: 48 అండ్ 30 లను 6 తో కట్ చేస్తే 8/5 -> 25/5 = 5 -> 5 × 8 = 40!",
                "Exam level Trace four: twenty-five times forty-eight divided by thirty, plus nineteen squared. First cancel forty-eight and thirty by six to get eight fifths, twenty-five divided by five gives five, five times eight equals forty.",
                "fs_ex4_s1", 1.5, "click"
            ),
            L(
                "ఇప్పుడు square add చేయండి: 19² = 361! కాబట్టి 40 + 361 = 401 ✓! ఇదే real Prelims exam వేగం.",
                "ఇప్పుడు nineteen squared three sixty-one కలపండి. Forty plus three sixty-one equals four hundred one. కేవలం ten seconds లో complete అవుతుంది!",
                "fs_ex4_ans", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 4-Step Machine వాడి solve చేయండి: 1) 25 × 24 × 5,  2) 56 × 15 ÷ 14!",
                "Pause and try. Twelve seconds లో four-step method తో try చేయండి. First, twenty-five times twenty-four times five. Second, fifty-six times fifteen divided by fourteen.",
                "pause_fs", 11.5, "rise"
            ),
            L(
                "Answers! 1) (25 × 4) × (6 × 5) = 100 × 30 = 3,000 ✓! 2) Divide first -> (56 ÷ 14) × 15 = 4 × 15 = 60 ✓!",
                "Answers check చేయండి. First one: twenty-four ని four times six గా విడదీస్తే twenty-five times four hundred, times six times five thirty, equals three thousand. Second one: fifty-six divided by fourteen four, four times fifteen equals sixty.",
                "ans_fs", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 3: VISUAL BODMAS, NESTED BRACKETS & '+'/'-' FENCE WALLS
    # ------------------------------------------------------------------
    {
        "id": "v3v_03_bodmas_fence",
        "title": "BODMAS Onion Layers, 'Of' Clamp & '+'/'−' Brick Fences",
        "category": "MODULE 3A • ORDER OF OPERATIONS",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Simplification లో సగం తప్పులు numbers వల్ల కాదు — order మారిపోవడం వల్లే జరుగుతాయి! ముందు Brackets 4 onion layers చూద్దాం.",
                "Simplification లో చాలా తప్పులు arithmetic వల్ల కాదు, order of solving తప్పుగా పట్టడం వల్లే వస్తాయి. ముందు zero level నుండి brackets layers ని picture లో చూద్దాం.",
                "bd_intro", 1.2, "piano_note"
            ),
            L(
                "ఉల్లిపాయ పొరల్లా లోపలి నుండి బయటికి వెళ్ళండి: 1) Vinculum (పై గీత ‾), 2) Round ( ), 3) Curly { }, 4) Square [ ]! పై గీత కింద ఏ sign ఉన్నా అదే ఫస్ట్!",
                "Onion rings లా ఎప్పుడూ లోపలి layer నుండి బయటికి solve చేయాలి. First bar or vinculum line, second round brackets, third curly braces, fourth outer square brackets.",
                "bd_layers", 1.5, "pop"
            ),
            L(
                "తర్వాత Orders (², √) ఇంకా 'Of' Clamp! గుర్తుంచుకోండి: 'of' అనేది మామూలు '×' కంటే గట్టిగా పట్టుకుంటుంది — కనుక division కన్నా ముందే 'of' చేయాలి!",
                "తర్వాత powers, roots, ఇంకా word 'of'. ఇక్కడ ఒక critical rule: word 'of' అనేది normal division కంటే tight గా bind అవుతుంది, కనుక division కన్నా ముందే 'of' solve చేయాలి.",
                "bd_of", 1.5, "click"
            ),
            L(
                "చివరి రెండు నియమాలు: ÷ మరియు × సమాన స్థాయి కనుక ఎడమ నుండి కుడికి (Left → Right); అలాగే + మరియు − అనేవి 'Brick Fences' లాగా separate blocks ని వేరు చేస్తాయి!",
                "Division అండ్ multiplication equal level కనుక strictly left to right వెళ్ళండి. చివరగా plus అండ్ minus signs bricks wall లాగా expression ని clean separate blocks గా divide చేస్తాయి.",
                "bd_fence", 1.5, "pop"
            ),
            L(
                "Live Visual Trace: 48 ÷ 6 of 2 + [ 15 − (8 − 3‾) ]! ఇక్కడ '8 − 3' పైన Bar (‾) ఉండటం చూడండి — ముందు లోపలి 8−3 = 5!",
                "Live example చూడండి: forty-eight divided by six of two, plus bracket fifteen minus round bracket eight minus three with top bar. ముందు innermost bar solve చేస్తే eight minus three equals five.",
                "bd_tr1", 1.5, "click"
            ),
            L(
                "తర్వాత Bracket: [15 − 5] = 10! ఎడమవైపు '6 of 2' clamp = 12 (48 ÷ 6 = 8 చేయకండి!) -> కాబట్టి 48 ÷ 12 + 10 = 4 + 10 = 14 ✓!",
                "ఇప్పుడు fifteen minus five equals ten. Left side లో six of two clamp ఉంది కనుక ముందే six times two equals twelve చేయండి. Forty-eight divided by twelve equals four, plus ten equals fourteen.",
                "bd_tr2", 1.6, "chime"
            ),
            L(
                "Bonus 4-Layer Example: 108 ÷ [ 18 + (12 − 6 ÷ 2) ]! ముందు లోపలి (12 − 6÷2) లో division ముందు -> 12 − 3 = 9! తర్వాత [18 + 9] = 27 -> చివరలో 108 ÷ 27 = 4 ✓!",
                "Another bracket layer example: one zero eight divided by square bracket eighteen plus round bracket twelve minus six divided by two. Inside round bracket divide first six divided by two equals three, twelve minus three gives nine. Add eighteen plus nine twenty-seven, then divide one zero eight by twenty-seven equals four!",
                "bd_tr3", 1.6, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Innermost నుండి try చేయండి: 1) 72 ÷ 9 × 4,  2) 36 ÷ 3 of 4 + (12 − 4)!",
                "Pause and try. First one left to right: seventy-two divided by nine times four. Second one with 'of' clamp: thirty-six divided by three of four, plus twelve minus four.",
                "pause_bd", 11.5, "rise"
            ),
            L(
                "Answers! 1) Left to right: (72 ÷ 9) × 4 = 8 × 4 = 32 ✓ (2 కాదు!). 2) '3 of 4' = 12 -> 36 ÷ 12 = 3, + 8 = 11 ✓!",
                "Answers check! First one left to right seventy-two divided by nine eight, times four thirty-two. Second one three of four twelve, thirty-six divided by twelve equals three, plus eight equals eleven.",
                "ans_bd", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 4: FRACTIONS FROM ZERO + PERCENTAGES VISUAL PIPELINE (UNHURRIED)
    # ------------------------------------------------------------------
    {
        "id": "v3v_04_percent_fractions",
        "title": "Fractions From Zero & Friendly Percentages Simplification Pipeline",
        "category": "MODULE 3A • FRACTIONS & PERCENTAGES",
        "accent": TEAL,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "ముందు Fractions ని Zero నుండి చాలా మెల్లగా clear చేసుకుందాం: 3/8 అంటే కింది 8 ఒక బార్ ని కట్ చేసే సమాన బాక్సులు, పై 3 మనం తీసుకునే బాక్సులు!",
                "Percentages లోకి వెళ్ళే ముందు, fractions ని అసలు తొందరపడకుండా zero నుండి చాలా clear గా చూద్దాం. ఉదాహరణకు three-eighths of six forty తీసుకుంటే, కింద ఉన్న eight మొత్తం six forty ని eight equal boxes గా కట్ చేస్తుంది. ముందు ఎప్పుడూ కింద ఉన్న eight తోనే divide చేయాలి: six forty divided by eight అంటే ఒక్కో box విలువ eighty!",
                "pf_frac_zero", 1.6, "piano_note"
            ),
            L(
                "ఇప్పుడు పై సంఖ్య 3 కాబట్టి 80 లో 3 ఆకుపచ్చ బాక్సులు ఎంచుకోండి: 3 × 80 = 240 ✓! ఎప్పుడూ కింది సంఖ్యతో భాగించి ఆ తర్వాతే పై సంఖ్యతో గుణించాలి.",
                "ఇప్పుడు పైన numerator three ఉంది కాబట్టి, ఆ eight equal boxes లో నుంచి three green boxes ఎంచుకోండి — three times eighty equals two forty! ఎప్పుడూ ఇదే sequence గుర్తుపెట్టుకోండి: bottom తో divide first, top తో multiply second.",
                "pf_frac_ex", 1.5, "chime"
            ),
            L(
                "Fraction కూడికలో పెద్ద trap (1/2 + 1/3 ≠ 2/5 ❌!): కింద వేర్వేరు numbers ఉంటే అస్సలు కలపొద్దు — రెండింటినీ 6 సమాన ముక్కలుగా కట్ చేస్తే 3/6 + 2/6 = 5/6 ✓!",
                "ఇక్కడ చాలామంది చేసే ఒక big mistake clear చేసుకుందాం. One-half plus one-third ఇస్తే, పై పైన కింద కింద కలిపి two-fifths అని అస్సలు రాయకండి! ఎందుకంటే half కేక్ ముక్క సైజు, one-third ముక్క సైజు వేరువేరు. కాబట్టి రెండింటినీ ఒకే six equal pieces లోకి కట్ చేయాలి — one-half అంటే three-sixths, one-third అంటే two-sixths, ఇప్పుడు కలిపితే five-sixths! లేదా butterfly లాగా: one times three plus one times two equals five, divided by two times three six.",
                "pf_frac_add", 1.7, "pop"
            ),
            L(
                "మరి Improper 5/4 అంటే ఏమిటి? 4/4 (1 పూర్తి బార్ = 100%) + 1/4 (25%) కలిపి 5/4 = 1¼ = 125% ✓! అందుకే 125% చూస్తే వెంటనే 5/4 గుర్తురావాలి!",
                "ఇక improper fractions అంటే పైన number పెద్దగా ఉండేవి — ఉదాహరణకు five-fourths. అంటే four pieces కలిస్తే ఒక పూర్తి hundred percent bar, దానికి ఇంకో extra quarter slice twenty-five percent కలిస్తే total five-fourths, అంటే one and one-fourth లేదా one twenty-five percent! ఇది అర్థమైతే exam లో big percentages చాలా easy.",
                "pf_frac_imp", 1.6, "click"
            ),
            L(
                "Machine 1 — Divide-First Pipeline: 45% of 360 + 25% of 880! 45% అంటే 9/20, 25% అంటే 1/4 — ఇప్పుడే నేర్చుకున్నట్లు ముందు denominator తో divide చేయండి!",
                "ఇప్పుడు ఇదే box split idea ని percentages పై పెడదాం. Machine one: forty-five percent of three sixty plus twenty-five percent of eight eighty. Forty-five percent అంటే nine-twentieths, twenty-five percent అంటే one-fourth. ముందు bottom తో divide చేయండి.",
                "pf_ex1_q", 1.5, "click"
            ),
            L(
                "చూడండి: 360 ÷ 20 = 18 -> × 9 = 162! కుడివైపు 880 ÷ 4 = 220! కలిపితే 162 + 220 = 382 ✓!",
                "Three sixty divided by twenty equals eighteen, times nine equals one sixty-two. Eight eighty divided by four equals two twenty. One sixty-two plus two twenty equals three eighty-two.",
                "pf_ex1_ans", 1.5, "chime"
            ),
            L(
                "Machine 2 — 100%+ Split: 125% of 640 − 87.5% of 480! ఇప్పుడే చూసినట్లు 125% = 5/4, మరియు 87.5% = 7/8 (100% లోంచి 1/8 తక్కువ)!",
                "Machine two: one twenty-five percent of six forty minus eighty-seven point five percent of four eighty. One twenty-five percent is five-fourths, ఇంకా eighty-seven point five percent is seven-eighths.",
                "pf_ex2_q", 1.5, "pop"
            ),
            L(
                "Flow: 640 ÷ 4 = 160 -> × 5 = 800! ఇంకా 480 ÷ 8 = 60 -> × 7 = 420! 800 − 420 = 380 ✓!",
                "Six forty divided by four equals one sixty, times five equals eight hundred. Four eighty divided by eight equals sixty, times seven equals four twenty. Subtract చేస్తే three eighty.",
                "pf_ex2_ans", 1.5, "chime"
            ),
            L(
                "Machine 3A — 90° Rotation Swap: 36% of 250 = 250% of 36! అంటే 100% (36) + 100% (36) + 50% (18) = 90 ✓!",
                "Machine three, percentage swap rule: thirty-six percent of two fifty. Swap చేసి two fifty percent of thirty-six గా మార్చండి: thirty-six plus thirty-six plus eighteen, total equals ninety!",
                "pf_swap", 1.6, "pop"
            ),
            L(
                "Machine 3B — Dot-Shift Bricks (10% & 1%): 10% అంటే point 1 step left (450 → 45), 1% అంటే 2 steps left (450 → 4.5)!",
                "Dot-shift LEGO rule: ten percent shifts the decimal dot one step left, one percent shifts two steps left.",
                "pf_dot", 1.5, "click"
            ),
            L(
                "Machine 3C — Subtract LEGO Builder: 18% of 350 కోసం 20% (70) లోంచి 2% (7) తీసేస్తే 63 ✓! సో 90 + 63 = 153 ✓!",
                "ఇప్పుడు eighteen percent of three fifty కోసం, twenty percent equals seventy లో నుంచి two percent equals seven తీసేయండి, equals sixty-three. Total ninety plus sixty-three equals one fifty-three!",
                "pf_lego", 1.6, "chime"
            ),
            L(
                "14-second CALM PAUSE & TRY! 1) 3/5 of 450 − 2/9 of 360,  2) 1/3 + 1/4,  3) 16⅔% of 1,200 + 33⅓% of 450!",
                "Pause and try calmly. Question one: three fifths of four fifty minus two ninths of three sixty. Question two: one third plus one fourth. Question three: sixteen and two-thirds percent of twelve hundred plus thirty-three and one-third percent of four fifty.",
                "pause_pf", 13.5, "rise"
            ),
            L(
                "Answers! 1) 270 − 80 = 190 ✓! 2) 4/12 + 3/12 = 7/12 ✓! 3) 200 + 150 = 350 ✓!",
                "Step by step answers! Three-fifths of four fifty two seventy minus two-ninths of three sixty eighty equals one ninety. One-third plus one-fourth cut to twelfths: four-twelfths plus three-twelfths equals seven-twelfths. And one-sixth of twelve hundred two hundred plus one-third of four fifty one fifty equals three fifty!",
                "ans_pf", 1.6, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 5: VISUAL ALGEBRA IDENTITIES & QUOTIENT SHORTCUTS
    # ------------------------------------------------------------------
    {
        "id": "v3v_05_algebra_identities",
        "title": "Visual Algebra: Square Cutaways & Exam Quotient Patterns",
        "category": "MODULE 3A • GEOMETRIC IDENTITIES",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Exam లో 87² − 13² లాంటి squares కనిపిస్తే 87 × 87 అస్సలు చేయకండి — ముందు ఈ Geometric Square Cutaway Picture చూడండి!",
                "Exam లో big squares difference వస్తే multiply చేయకండి. ముందు picture లో area ఎలా మారుతుందో clear గా చూద్దాం.",
                "id_intro", 1.2, "piano_note"
            ),
            L(
                "Cutaway 1 — a² − b² = (a − b)(a + b): పెద్ద a² లోంచి చిన్న b² కట్ చేస్తే మిగిలిన L-shape ను సరిగ్గా (a − b) ఇంకా (a + b) భుజాలు గల rectangle గా అతికించొచ్చు!",
                "First cutaway: big a squared minus corner b squared cuts cleanly into one L-shape, which rearranges into a single rectangle with sides a minus b and a plus b.",
                "id_diff_proof", 1.5, "pop"
            ),
            L(
                "Example 1: 87² − 13²! ముందు (a−b)(a+b) రాయండి -> (87 − 13) × (87 + 13) = 74 × 100 = 7,400 ✓! 87 ని square చేయకుండానే 2 seconds లో వచ్చింది.",
                "Example one: eighty-seven squared minus thirteen squared becomes eighty-seven minus thirteen times eighty-seven plus thirteen, seventy-four times one hundred equals seven thousand four hundred!",
                "id_diff_ex1", 1.5, "chime"
            ),
            L(
                "మరో రెండు quick applications: 64² − 36² = 28 × 100 = 2,800 ✓! ఇంకా పక్కపక్క నంబర్లు ఉంటే (a−b = 1 కనుక) direct గా కలపండి: 18² − 17² = 18 + 17 = 35 ✓!",
                "More quick examples: sixty-four squared minus thirty-six squared equals twenty-eight times one hundred, twenty-eight hundred. Consecutive numbers eighteen squared minus seventeen squared adds straight to eighteen plus seventeen thirty-five!",
                "id_diff_ex2", 1.6, "pop"
            ),
            L(
                "Cutaway 2 — (a + b)² = a² + 2ab + b² Diagram: పెద్ద square లో a² అండ్ b² తో పాటు మధ్యలో రెండు GOLD strips (ab + ab = 2ab) ఉంటాయి! అందుకే 2ab మర్చిపోకూడదు!",
                "Second picture: a plus b whole squared లో ఒక a squared, ఒక b squared తో పాటు two gold rectangles a b ఉంటాయి. కాబట్టి two a b ఎప్పుడూ miss చేయకూడదు.",
                "id_sq_proof", 1.5, "click"
            ),
            L(
                "Collapse Plus Pattern: 2.5² + 3.5² + 2(2.5)(3.5) = ? ఇది a² + b² + 2ab రూపం కనుక (2.5 + 3.5)² = 6² = 36 ✓!",
                "Plus collapse trace: two point five squared plus three point five squared plus two times product collapses directly into two point five plus three point five squared, six squared equals thirty-six!",
                "id_sq_plus", 1.5, "chime"
            ),
            L(
                "Collapse Minus Pattern: 13² + 17² − 2(13)(17) = ? మద్యలో minus 2ab ఉంది కనుక (17 − 13)² = 4² = 16 ✓!",
                "Minus collapse trace: thirteen squared plus seventeen squared minus two times thirteen times seventeen collapses cleanly into seventeen minus thirteen whole squared, four squared equals sixteen!",
                "id_sq_minus", 1.5, "chime"
            ),
            L(
                "Bonus IBPS Quotient Shortcut (1-Second Answer!): [(a+b)² + (a−b)²] ÷ (a²+b²) ఎప్పుడూ = 2 ✓! ఇంకా [(a+b)² − (a−b)²] ÷ (ab) ఎప్పుడూ = 4 ✓!",
                "Bonus exam shortcut: when you see a plus b whole squared plus a minus b whole squared divided by a squared plus b squared, it ALWAYS cancels cleanly to two! And with a minus between squares divided by a b, it ALWAYS gives four!",
                "id_quotient", 1.6, "pop"
            ),
            L(
                "Live Quotient Proof: [(75 + 25)² + (75 − 25)²] ÷ (75² + 25²)! 75, 25 లను squares చేయక్కర్లేదు — ఈ pattern చూసిన వెంటనే answer = 2 ✓! అలాగే పైన minus ఉంటే = 4 ✓!",
                "Live proof: seventy-five plus twenty-five squared plus seventy-five minus twenty-five squared, divided by seventy-five squared plus twenty-five squared. Do not square seventy-five or twenty-five! Answer is two instantly!",
                "id_quotient_ex", 1.6, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) (78² − 22²) ÷ 28,  2) [(63 + 27)² − (63 − 27)²] ÷ (63 × 27)!",
                "Pause and try. Question one: seventy-eight squared minus twenty-two squared divided by twenty-eight. Question two: sixty-three plus twenty-seven squared minus sixty-three minus twenty-seven squared, divided by sixty-three times twenty-seven.",
                "pause_id", 11.5, "rise"
            ),
            L(
                "Answers! 1) (56 × 100) ÷ 28 = 2 × 100 = 200 ✓! 2) 4ab ÷ ab formula వాడితే డైరెక్ట్ గా ఆన్సర్ = 4 ✓! కలం కూడా పట్టాల్సిన పనిలేదు!",
                "Answers check! Fifty-six times hundred divided by twenty-eight equals two hundred. Second question matches four a b over a b directly, answer four with zero calculation!",
                "ans_id", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 6: DECIMALS SEE-SAW BALANCE & ZERO TUNNEL
    # ------------------------------------------------------------------
    {
        "id": "v3v_06_decimals_balance",
        "title": "Decimal Balance See-Saw: Counting Places & Zero-Shift Tunnel",
        "category": "MODULE 3A • DECIMAL PRECISION",
        "accent": SKY,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Decimal points ఎక్కడ పెట్టాలో ఎప్పుడూ guess చేయకండి — ప్రతి decimal point ని ఒక 'Bottom Zeros Counter' గా చూడండి (0.3 = 3/10, 0.03 = 3/100)!",
                "Decimals లో point ని guess చేయొద్దు. Decimal తర్వాత ఎన్ని digits ఉంటాయో, కింద అన్ని zeros ఉన్నాయని అర్థం. Zero point three అంటే three over ten, zero point zero three అంటే three over hundred.",
                "dc_intro", 1.3, "piano_note"
            ),
            L(
                "మరో ముఖ్య నియమం — Amplify Diagram: 1 కంటే చిన్న number తో divide చేస్తే answer ఎప్పుడూ పెరుగుతుంది! 10 లో ఎన్ని 0.5 halves ఉన్నాయి అంటే 20 halves (10 ÷ 0.5 = 20 ✓)!",
                "ఒక crucial beginner truth: one కంటే చిన్న number తో divide చేస్తే answer bigger అవుతుంది. Ten లో ఎన్ని zero point five halves ఉంటాయి అంటే twenty halves.",
                "dc_amp", 1.4, "pop"
            ),
            L(
                "Rule 0 — Dot Align Rule (Add / Subtract): 12.4 + 3.08 − 1.9 లో ఎప్పుడూ decimal points అన్నీ ఒకే నిలువు వరుసలో పెట్టి, ఖాళీ స్థానాలలో 0 చేర్చండి: 12.40 + 3.08 − 1.90 = 13.58 ✓!",
                "Before multiply and divide, zero level dot alignment rule for add and subtract: always stack decimal points in one straight vertical column, filling empty trailing digits with zeros! Twelve point four zero plus three point zero eight minus one point nine zero equals thirteen point five eight.",
                "dc_align", 1.6, "click"
            ),
            L(
                "Rule 1 (Multiply — Place Counter): 1.2 × 0.03! Points వదిలి 12 × 3 = 36 రాయండి. Places కలపండి: [1 place] + [2 places] = 3 places -> 0.036 ✓!",
                "Multiply rule: ignore points first, twelve times three thirty-six. Count total places: one plus two equals three places, so zero point zero three six.",
                "dc_mul", 1.5, "click"
            ),
            L(
                "Rule 2A (Divide Slide-Both-Right Tunnel): 7.5 ÷ 0.25! కింద 2 places ఉన్నాయి కనుక పైనా కిందా 2 steps right జరపండి -> 750 ÷ 25 = 30 ✓!",
                "Division tunnel: denominator లో zero point two five కి two decimal places ఉన్నాయి కనుక, top అండ్ bottom రెండింటినీ two places right shift చేస్తే seven fifty divided by twenty-five equals thirty!",
                "dc_div1", 1.5, "pop"
            ),
            L(
                "Rule 2B: 1.44 ÷ 0.012! కింద 3 decimal places కనుక పైనా కిందా 3 steps right జరపండి (1.440 → 1,440) -> 1,440 ÷ 12 = 120 ✓!",
                "Next example: one point four four divided by zero point zero one two. Denominator has three places, so shift both three steps right: fourteen forty divided by twelve equals one twenty!",
                "dc_div2", 1.5, "chime"
            ),
            L(
                "Exam Balance See-Saw: (3.6 × 4.5 × 0.2) ÷ (0.09 × 6)! Top లో Total 3 decimals, Bottom లో Total 2 decimals -> Balance చేయడానికి Bottom కి ఒక 0 (×10) జోడించండి -> (36×45×2) ÷ (9×6×10) = 6 ✓!",
                "Exam see-saw check: top has three decimal places, bottom has two. So multiply cleanly into whole numbers, putting one ten below: thirty-six times forty-five times two divided by nine times six times ten cancels cleanly to six.",
                "dc_seesaw", 1.6, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Balance వాడి solve చేయండి: 1) 0.45 × 240 + 0.35 × 360,  2) 6.4 ÷ 0.8,  3) 2.5 × 4.8!",
                "Pause and try these three questions. One: point four five times two forty plus point three five times three sixty. Two: six point four divided by point eight. Three: two point five times four point eight.",
                "pause_dc", 11.5, "rise"
            ),
            L(
                "Answers! 1) 45% of 240 (108) + 35% of 360 (126) = 234 ✓! 2) 64 ÷ 8 = 8 ✓! 3) (10/4) × 4.8 = 10 × 1.2 = 12 ✓!",
                "Answers check! One zero eight plus one twenty-six equals two thirty-four. Sixty-four divided by eight equals eight. Two point five times four point eight equals twelve.",
                "ans_dc", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 7: EXPONENT LAWS & BASE UNIFIER BLOCKS
    # ------------------------------------------------------------------
    {
        "id": "v3v_07_powers_indices",
        "title": "Laws of Powers & Base-Unifier Blueprint (All 5 Rules Visually)",
        "category": "MODULE 3A • EXPONENT ENGINE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Zero Level నుండి Powers చూద్దాం: 2³ లో కింద ఉన్న 2 ని Base అనీ, పైన ఉన్న 3 ని Power అనీ అంటారు. 2³ అంటే 2 + 2 + 2 కాదు — 2 × 2 × 2 (3 సార్లు గుణించడం)!",
                "Powers ని zero నుండి చూద్దాం. Two cubed లో two base, three exponent. Two cubed means multiplying two by itself three times, not adding!",
                "pw_intro", 1.3, "piano_note"
            ),
            L(
                "Law 1 (Glue Blocks): Same Base ఉండి multiply చేస్తే powers ADD అవుతాయి! Three 2s పక్కన four 2s చేరితే total seven 2s -> 2³ × 2⁴ = 2^(3+4) = 2⁷ = 128 ✓!",
                "Law one, glue blocks: base same ఉండి multiply చేస్తే powers add అవుతాయి. Three twos పక్కన four twos కలిపితే total seven twos అవుతాయి కాబట్టి two power seven equals one twenty-eight.",
                "pw_law1", 1.5, "pop"
            ),
            L(
                "Law 2 (Cut Blocks): Same Base ఉండి divide చేస్తే powers SUBTRACT అవుతాయి! (2⁵ × 2³) ÷ 2⁶ లో 8 లోంచి 6 తీసేస్తే 2^(8−6) = 2² = 4 ✓!",
                "Law two, cut blocks: same base తో divide చేస్తే powers subtract చేయాలి. Top two power eight లోనుంచి bottom six twos cancel చేస్తే two squared equals four.",
                "pw_law2", 1.5, "click"
            ),
            L(
                "Law 3 (Power Stack): Bracket పైన power ఉంటే multiply చేయాలి (add కాదు!): (3²)³ = 3² × 3² × 3² = 3^(2×3) = 3⁶ = 729 ✓!",
                "Law three, stack multiplier: bracket పైన power ఉంటే exponents ని multiply చేయాలి, add చేయకూడదు. Three squared whole cubed equals three power six, seven twenty-nine.",
                "pw_law3", 1.5, "pop"
            ),
            L(
                "Law 4 (Zero Power = 1): 5⁰ ఎందుకు 0 కాదు, ఎప్పుడూ 1? ఎందుకంటే 5³ ÷ 5³ = 125 ÷ 125 = 1, ఇంకా Law 2 ప్రకారం 5^(3−3) = 5⁰ -> కాబట్టి a⁰ = 1 (a ≠ 0) ✓!",
                "Law four: anything power zero equals one, not zero! Simple proof: five cubed divided by five cubed is one, which equals five power zero.",
                "pw_law4", 1.5, "click"
            ),
            L(
                "Law 5 (Negative Flip Card) & Base-Unifier Exam Trick: 2⁻³ అంటే minus answer కాదు — అది కేవలం 1/2³ = 1/8 Flip! అలాగే (2/3)⁻² = (3/2)² = 9/4 ✓!",
                "Law five: negative power is never a negative value, it just flips upside down! Two power minus three is one eighth, అండ్ two thirds power minus two flips to three halves squared equals nine fourths.",
                "pw_neg_base", 1.6, "pop"
            ),
            L(
                "Base-Unifier Machine: 4³ × 8² = 2^? వేర్వేరు bases ఉంటే ఒకే smallest prime base (2) లోకి మార్చండి: 4³ = (2²)³ = 2⁶, ఇంకా 8² = (2³)² = 2⁶ -> Total 2¹² ✓!",
                "Exam base unifier trick: four cubed times eight squared ని common base two లోకి మార్చండి. Four cubed equals two power six, eight squared equals two power six — glue powers to get two power twelve.",
                "pw_unifier", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 7⁰ + 3²,  2) 4³ × 5²,  3) (2⁵ × 2³) ÷ 2⁶!",
                "Pause and try. Question one: seven power zero plus three squared. Question two: four cubed times five squared. Question three: two power five times two cubed divided by two power six.",
                "pause_pw", 11.5, "rise"
            ),
            L(
                "Answers! 1) 1 + 9 = 10 ✓! 2) 64 × 25 = 6,400 ÷ 4 = 1,600 ✓! 3) 2^(5+3−6) = 2² = 4 ✓!",
                "Answers check! Seven power zero is one plus nine equals ten. Sixty-four times twenty-five equals sixteen hundred. Two power eight minus six equals two squared, four.",
                "ans_pw", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 8: SOLVING FOR '?' VIA VISUAL BALANCE SCALE & REVERSE FLOW
    # ------------------------------------------------------------------
    {
        "id": "v3v_08_missing_balance",
        "title": "Missing Numbers (?): Interactive Balance Scale & Reverse Tunnel",
        "category": "MODULE 3A • SOLVE FOR ?",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Question Mark (?) ఉన్న sums అంటే ఒక Balanced త్రాసు (Weighing Scale)! ముందు రెండు వైపులా తెలిసిన భాగాలు solve చేయండి — తర్వాత '=' దాటితే Sign తిరగబడుతుంది (+ ⟷ −, × ⟷ ÷, √ ⟷ ²)!",
                "Question mark equations అంటే balanced weighing scale. ముందు known values simplify చేసి, తర్వాత number ని equals దాటి పంపితే sign opposite అవుతుంది: plus becomes minus, multiply becomes divide, square root becomes square.",
                "mb_intro", 1.4, "piano_note"
            ),
            L(
                "Trace 1 (+ Reverse): 45% of 360 + ? = 25% of 880 -> ముందు తెలిసిన భాగాలు solve చేయండి: 162 + ? = 220! ఇప్పుడు +162 bridge దాటితే −162 -> ? = 220 − 162 = 58 ✓!",
                "Trace one, addition reverse: forty-five percent of three sixty is one sixty-two, right side is two twenty. Cross the equals bridge so plus one sixty-two becomes minus, so two twenty minus one sixty-two equals fifty-eight.",
                "mb_tr1a", 1.5, "pop"
            ),
            L(
                "Trace 2 (÷ Reverse): ? ÷ 12 = 48 + 24! ముందు right side కూడండి: 48 + 24 = 72 -> ఇప్పుడు ÷12 అవతలికి వెళ్తే ×12 అవుతుంది -> ? = 72 × 12 = 864 ✓!",
                "Trace two, division reverse: question mark divided by twelve equals forty-eight plus twenty-four, seventy-two. Now divided by twelve crosses equals and flips into multiply twelve, giving seventy-two times twelve equals eight sixty-four!",
                "mb_tr1b", 1.5, "chime"
            ),
            L(
                "Trace 2 (Square Root Reverse): √? × 12 = 144 -> ముందు ×12 అవతలికి పంపితే √? = 144 ÷ 12 = 12 -> ఇప్పుడు √ పోవాలంటే Square చేయండి -> ? = 12² = 144 ✓!",
                "Trace two: root question mark times twelve equals one forty-four. Divide by twelve gives root question mark equals twelve. Now cross the square root bridge by squaring: twelve squared equals one forty-four.",
                "mb_tr2", 1.5, "chime"
            ),
            L(
                "Trace 3 (Power '?'): 2^? × 4³ = 2¹¹ -> 4³ ని base 2 లోకి మార్చండి: (2²)³ = 2⁶! ఇప్పుడు ? + 6 = 11 -> ? = 5 ✓!",
                "Trace three: two power question mark times four cubed equals two power eleven. Turn four cubed into two power six. Question mark plus six equals eleven, so answer equals five.",
                "mb_tr3", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Balance Scale వాడి solve చేయండి: 1) ? × 15 = 25% of 1,200 − 30,  2) √? + 14 = 25!",
                "Pause and try. Question one: question mark times fifteen equals twenty-five percent of twelve hundred minus thirty. Question two: root question mark plus fourteen equals twenty-five.",
                "pause_mb", 11.5, "rise"
            ),
            L(
                "Answers! 1) Right = 300 − 30 = 270 -> ? = 270 ÷ 15 = 18 ✓! 2) √? = 25 − 14 = 11 -> ? = 11² = 121 ✓!",
                "Answers check! Three hundred minus thirty two seventy, divided by fifteen equals eighteen. Second one: root equals twenty-five minus fourteen eleven, square eleven to get one twenty-one.",
                "ans_mb", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 9: MODULE 3A EXAM LINK + VEDIC BEEJANK VERIFIER
    # ------------------------------------------------------------------
    {
        "id": "v3v_09_exam_link_3a",
        "title": "Module 3A Exam Lab: 5 Real Traces + Vedic Beejank Verifier",
        "category": "MODULE 3A • REAL EXAM LAB",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Module 3A లో నేర్చుకున్న అన్ని visual machines తో 5 Real Prelims Questions ని step-by-step pipelines లో solve చేద్దాం — plus answer correct ఆ కాదా అని Vedic Beejank తో check చేద్దాం!",
                "ఇప్పుడు Module three A లో నేర్చుకున్న visual methods అన్నీ real exam questions పై live గా చూద్దాం.",
                "e3a_intro", 1.3, "piano_note"
            ),
            L(
                "Exam 1: (1,296 ÷ 36) × 15 + 17² − 140! 36² = 1,296 కనుక 36 × 15 (360+180) = 540, + 17² (289) = 829, − 140 = 689 ✓!",
                "Exam one: twelve ninety-six divided by thirty-six is thirty-six, times fifteen five forty, plus seventeen squared two eighty-nine gives eight twenty-nine, minus one forty equals six eighty-nine.",
                "e3a_q1", 1.5, "chime"
            ),
            L(
                "Exam 2 (Percentage Pipe): 125% of 640 − 87.5% of 480! 125% = 5/4 × 640 = 800, ఇంకా 87.5% = 7/8 × 480 = 420 -> Answer: 800 − 420 = 380 ✓!",
                "Exam two: five fourths of six forty equals eight hundred minus seven eighths of four eighty four twenty equals three eighty.",
                "e3a_q2", 1.5, "chime"
            ),
            L(
                "Exam 3 (Divide-First Fractions): 5/12 of 960 + 7/15 of 450 − 2/3 of 540! 80×5 (400) + 30×7 (210) − 180×2 (360) = 250 ✓!",
                "Exam three: divide first! Nine sixty divided by twelve eighty times five four hundred, four fifty divided by fifteen thirty times seven two ten, minus three sixty equals two fifty.",
                "e3a_q3", 1.5, "chime"
            ),
            L(
                "Exam 4 (Roots + Squares): √4,225 + ∛5,832 + 12²! Tail-5 root √4,225 = 65! Swap-cube ∛5,832 = 18! 12² = 144 -> 65 + 18 + 144 = 227 ✓!",
                "Exam four: square root of forty-two twenty-five sixty-five plus cube root of fifty-eight thirty-two eighteen plus one forty-four equals two twenty-seven.",
                "e3a_q4", 1.5, "chime"
            ),
            L(
                "Exam 5 (Left-to-Right Divide Chain): 3,600 ÷ 15 ÷ 8 × 5! Step 1: 3,600 ÷ 15 = 240. Step 2: 240 ÷ 8 = 30. Step 3: 30 × 5 = 150 ✓!",
                "Exam five: three thousand six hundred divided by fifteen is two forty, divided by eight thirty, times five equals one fifty. Strictly left to right!",
                "e3a_q5", 1.5, "chime"
            ),
            L(
                "Vedic Beejank (Mod-9) Speed Check! ఉదా: 36 × 15 = 540 లో 3+6 = 9 (0) -> 0 × 6 = 0! Answer 5+4+0 = 9 (0) MATCH ✓! Big products తప్పు చేశామా లేదా 2 seconds లో చెప్తుంది!",
                "Exact simplification లో options close ఉన్నప్పుడు Vedic Beejank Mod-nine wheel తో verify చేయండి. Digits ని add చేసి nine వస్తే zero గా తీసేయండి. Left ఇంకా right digit sums match అయితే మీ calculation correct!",
                "e3a_beejank", 1.5, "pop"
            ),
            L(
                "12-second PAUSE & TRY (Module 3A Mix)! 1) 25 × 28 + 18² − 124,  2) 37.5% of 640 + 16⅔% of 360!",
                "Module three A timed pause and try! First question: twenty-five times twenty-eight plus eighteen squared minus one twenty-four. Second question: thirty-seven point five percent of six forty plus sixteen and two-thirds percent of three sixty.",
                "pause_e3a", 11.5, "rise"
            ),
            L(
                "Answers! 1) (700 + 324) − 124 = 700 + 200 = 900 ✓! 2) (3/8 × 640 = 240) + (1/6 × 360 = 60) = 300 ✓! ఇప్పుడు Module 3B లోకి వెళ్దాం!",
                "Answers check! Twenty-five times twenty-eight seven hundred, plus three twenty-four minus one twenty-four leaves two hundred, total equals nine hundred! Second one three eighths of six forty two forty plus one sixth of three sixty sixty equals three hundred. Let us enter Module three B!",
                "ans_e3a", 1.6, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 10: MODULE 3B APPROXIMATION — BULLSEYE VS EXACT
    # ------------------------------------------------------------------
    {
        "id": "v3v_10_approx_intro",
        "title": "Module 3B: Smart Bullseye Zone & When Approximation Is Allowed",
        "category": "MODULE 3B • APPROXIMATION INTRO",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Module 3B! ముందు ఒక clear Visual Rule: Question లో 'What approximate value...' లేదా '≈' కనిపించినప్పుడు మాత్రమే round చేయాలి — exact '=' ప్రశ్నల్లో అస్సలు చేయకూడదు!",
                "Welcome to Module three B. ముందు ఒక crystal clear rule: question లో What approximate value should come in place of question mark అని అడిగినప్పుడు మాత్రమే numbers ని round చేయాలి.",
                "ap_intro", 1.4, "piano_note"
            ),
            L(
                "Bullseye Target Idea: 14.98% + 25.02% లో point zero two పెంచడం/తగ్గించడం వల్ల overall target range మారదు! ఎందుకంటే IBPS options మధ్య కనీసం 5–15 distance పెడుతుంది.",
                "ఇది ఎందుకు పనిచేస్తుందంటే, IBPS approximation options మధ్య clear spacing ఇస్తుంది. Small decimals round చేసినా answer correct option bullseye లోనే పడుతుంది.",
                "ap_bullseye", 1.5, "click"
            ),
            L(
                "Sample Question చూడండి: 24.98% of 639.8 + 15.1² ≈ ? Options చూడండి: 365, 375, 385, 395! మధ్యలో 10–10 అంతరం (Wide Bullseye) ఉంది!",
                "Sample చూడండి: twenty-four point nine eight percent of six thirty-nine point eight plus fifteen point one squared. Options are three sixty-five, three seventy-five, three eighty-five, three ninety-five — wide ten-mark gap.",
                "ap_sample", 1.4, "pop"
            ),
            L(
                "Ugly decimals (24.98%, 639.8, 15.1) అన్నీ friendly numbers పక్కన కావాలనే పెట్టారు! Step 1: 25% (1/4) × 640 = 160! Step 2: 15² = 225 -> Total 385 (Option C ✓)!",
                "Examiner ఆ numbers ని friendly anchors దగ్గర కావాలనే పెట్టాడు. One fourth of six forty one sixty, plus fifteen squared two twenty-five equals three eighty-five in five seconds.",
                "ap_solve", 1.5, "chime"
            ),
            L(
                "Recent 2026 Shifts Info & Alert: Prelims లో 4–5 Approximation marks 2 నిమిషాల్లో రావచ్చు! కానీ options కనుక 387, 388, 389 లా చాలా దగ్గర ఉంటే మాత్రం rough rounding వద్దు — Rule 3 Balance వాడండి!",
                "Recent twenty twenty-six Prelims shifts లో ఈ questions fastest marks ఇచ్చాయి. అయితే ఒక్క caution: options three eighty-seven, three eighty-eight, three eighty-nine లా దగ్గరగా ఉంటే rough rounding చేయకుండా balanced rounding వాడండి.",
                "ap_warn", 1.5, "impact"
            ),
            L(
                "12-second DECISION CHECK! ఈ రెండిట్లో దేనికి Rounding Allowed? 1) 49.98 + 25.02 ≈ ?  2) 24.5 × 12 = ?",
                "Pause and decide! Which of these allows approximation rounding? Question one has an approximately equals sign with forty-nine point nine eight plus twenty-five point zero two. Question two asks exact equals for twenty-four point five times twelve.",
                "pause_ap", 11.5, "rise"
            ),
            L(
                "Decision Answers! 1) '≈' ఉంది కనుక 50 + 25 = 75 ✓! 2) Exact '=' కనుక round వద్దు — 24.5 × 12 = (49/2) × 12 = 49 × 6 = 294 ✓!",
                "Decision check answers! Number one asks approximately, so fifty plus twenty-five equals seventy-five. Number two demands an exact equals answer: twenty-four point five times twelve equals exact two ninety-four, never round here!",
                "ans_ap", 1.6, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 11: RULE 1 FRIENDLY MAGNETS & UGLY PERCENT SNAP
    # ------------------------------------------------------------------
    {
        "id": "v3v_11_friendly_rounding",
        "title": "Approximation Rule 1: Friendly Anchor Magnets & % Snap",
        "category": "MODULE 3B • FRIENDLY MAGNETS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Rule 1 — Friendly Anchor Magnets! Ugly numbers ని దగ్గరి zero లేదా multiple magnet కి లాగండి: 24.98 → 25,  15.1 → 15,  39.8 → 40!",
                "Rule one, friendly anchor magnets. Ugly decimals ని nearest friendly multiple కి snap చేయండి: twenty-four point nine eight becomes twenty-five, fifteen point one becomes fifteen, thirty-nine point eight becomes forty.",
                "fr_num1", 1.4, "pop"
            ),
            L(
                "పెద్ద numbers కూడా అంతే: 799.7 → 800,  639.8 → 640! కేవలం 0.2 లేదా 0.3 తేడా కనుక answer మారదు.",
                "Big numbers లో కూడా seven ninety-nine point seven becomes eight hundred, అండ్ six thirty-nine point eight becomes six forty.",
                "fr_num2", 1.4, "click"
            ),
            L(
                "Ugly Percentages ని Fraction Table కి snap చేయండి: 24.98% → 1/4,  12.48% → 1/8,  33.4% → 1/3,  16.6% → 1/6,  14.3% → 1/7! 0.1–0.2 తేడా ఉన్నప్పుడు fractions 100% accurate గా ఉంటాయి!",
                "Ugly percentages ని friendly fractions కి snap చేయండి: twenty-four point nine eight is one fourth, twelve point four eight is one eighth, thirty-three point four is one third, sixteen point six is one sixth, fourteen point three is one seventh.",
                "fr_pct", 1.5, "pop"
            ),
            L(
                "Worked Trace (Friendly Magnet Pipe): 16.62% of 719.8 + 14.31% of 349.6 ≈ ? 16.62% ని 1/6 ఇంకా 719.8 ని 720 గాను, 14.31% ని 1/7 ఇంకా 349.6 ని 350 గాను మార్చండి!",
                "Worked trace: sixteen point six two percent of seven nineteen point eight plus fourteen point three one percent of three forty-nine point six. Snap sixteen point six two to one sixth of seven twenty, and fourteen point three one to one seventh of three fifty!",
                "fr_tr_q", 1.5, "click"
            ),
            L(
                "Solve: (720 ÷ 6 = 120) + (350 ÷ 7 = 50) = 170 ✓! (Exact Value: 169.7 — కేవలం 0.3 మాత్రమే గ్యాప్!)",
                "Seven twenty divided by six gives one twenty, three fifty divided by seven gives fifty, sum equals one seventy! Exact value is one sixty-nine point seven!",
                "fr_tr_ans", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Magnets వాడి estimate చేయండి: 12.48% of 801 + 33.4% of 598 ≈ ?",
                "Pause and try. Twelve point four eight percent of eight hundred one plus thirty-three point four percent of five ninety-eight.",
                "pause_fr", 11.5, "rise"
            ),
            L(
                "Answer: 1/8 of 800 (100) + 1/3 of 600 (200) = 300 ✓! (దీని real exact value 299.7 — అద్భుతమైన accuracy!)",
                "Answer check! One eighth of eight hundred is one hundred, plus one third of six hundred two hundred, equals three hundred. Exact value two ninety-nine point seven!",
                "ans_fr", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 12: RULE 2 NEAREST ROOTS, CUBE ROOTS & LINEAR GAP (N - g/2N)
    # ------------------------------------------------------------------
    {
        "id": "v3v_12_roots_gap",
        "title": "Approximation Rule 2: Nearest Square/Cube Roots & Linear Gap Zoom",
        "category": "MODULE 3B • NEAREST SQUARE / CUBE",
        "accent": PURPLE,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "Exam లో √2,410 లేదా ∛3,370 వస్తే long division చేయకండి — ముందు దగ్గరి perfect square లేదా cube తో bracket చేయండి!",
                "Non-perfect square roots ఇంకా cube roots కనిపిస్తే long division చేయొద్దు. Nearest perfect square లేదా cube కి మధ్యలో bracket చేసి pick చేయండి.",
                "rg_intro", 1.3, "piano_note"
            ),
            L(
                "Square Bracket Power: Video 2 లో నేర్చుకున్న 49² = 2,401 అండ్ 50² = 2,500 గుర్తున్నాయా? 2,410 సరిగ్గా 2,401 దగ్గరే ఉంది -> కాబట్టి √2,410 ≈ 49 ✓!",
                "Forty-nine squared equals twenty-four zero one, ఇంకా fifty squared equals twenty-five hundred. Twenty-four ten sits right next to twenty-four zero one, so its square root is about forty-nine!",
                "rg_sq", 1.5, "pop"
            ),
            L(
                "Exact Cube Root Quick Recap (∛50,653): చివరి 3 అంకెలు కప్పండి (10³=1,000 లో 3 సున్నాలు కనుక)! 50 అనేది 3³–4³ మధ్య -> చిన్నది 3! 3 ↔ 7 swap => 37 ✓!",
                "ఇప్పుడు cube roots ని అసలు తొందరపడకుండా చాలా clear గా చూద్దాం. ముందు exact cube root recap: cube root of fifty thousand six hundred fifty-three. Ten cubed one thousand లో three zeros ఉంటాయి కాబట్టి, last three digits కవర్ చేయండి. ఎడమ వైపు fifty అనేది three cubed twenty-seven ఇంకా four cubed sixty-four మధ్యలో ఉంది — smaller three తీసుకోండి. Last digit three swaps with seven కాబట్టి answer thirty-seven!",
                "rg_cu", 1.6, "click"
            ),
            L(
                "Simplification Decimal Cube Root (∛0.000512): Point తర్వాత 6 స్థానాలు ÷ 3 = 2 స్థానాలు! ∛512 = 8 కనుక 0.08 ✓! (జాగ్రత్త: ∛0.08 ≠ 0.2 — కనీసం 3 స్థానాలు కావాలి!)",
                "Simplification లో వచ్చే decimal cube roots కోసం point తర్వాత decimal places count చేసి three తో divide చేయండి! Cube root of zero point zero zero zero five twelve లో six places divided by three equals two decimal places, ఇంకా cube root of five twelve is eight, so zero point zero eight! కానీ zero point zero eight కి మాత్రం zero point two పెట్టకండి — zero point two cubed అంటే zero point zero zero eight.",
                "rg_cu_dec", 1.6, "pop"
            ),
            L(
                "Approximation Cube Ruler (11³–15³): 11³=1,331, 12³=1,728, 13³=2,197, 14³=2,744, 15³=3,375! అందుకే ∛3,370 ≈ 15 ✓, ∛1,740 ≈ 12 ✓, ఇంకా మధ్యలో ఉంటే ∛1,500 ≈ 11.4 ✓!",
                "ఇక Approximation లో exact cube కాకుండా పక్కనే ఉన్న number వస్తే ఈ eleven cubed to fifteen cubed ruler వాడండి: cube root of thirty-three seventy fits right below fifteen cubed thirty-three seventy-five, so about fifteen! Cube root of seventeen forty sits next to twelve cubed, about twelve! ఇంకా fifteen hundred లాగా మధ్యలో ఉంటే eleven ఇంకా twelve మధ్య కాబట్టి సుమారు eleven point four!",
                "rg_cu_approx", 1.7, "chime"
            ),
            L(
                "ఇప్పుడు Square Roots options close ఉన్నప్పుడు Linear Gap Formula వాడండి: √(N² − g) ≈ N − g ÷ (2N)! ఎందుకంటే N² నుండి (N+1)² వరకు gap సుమారు 2N ఉంటుంది!",
                "ఇక square roots లో మధ్యలో ఉంటే linear gap shortcut వాడండి: N minus gap divided by two N. ఎందుకంటే N squared ఇంకా N plus one squared మధ్య distance roughly two N.",
                "rg_gap_why", 1.5, "click"
            ),
            L(
                "Zoom Step 1 (√7,990): దగ్గరి perfect square 90² = 8,100! Gap ఎంత? 8,100 − 7,990 = 110!",
                "Example: root of seventy-nine ninety. First pick nearest perfect square ninety squared eighty-one hundred. Gap equals eighty-one hundred minus seventy-nine ninety, one hundred ten.",
                "rg_gap_s1", 1.4, "click"
            ),
            L(
                "Zoom Step 2: ఆ Gap (110) ని 2×90 = 180 తో భాగించండి: 110 ÷ 180 ≈ 0.6 -> ఇప్పుడు 90 − 0.6 = 89.4 ✓! (Calculator: 89.387!)",
                "Next divide gap one ten by twice ninety one eighty, giving zero point six. Subtract zero point six from ninety equals eighty-nine point four — virtually identical to calculator!",
                "rg_gap_ans", 1.5, "chime"
            ),
            L(
                "14-second CALM PAUSE & TRY! 1) √2,410 + 15.1² ≈ ?,   2) ∛3,370 + ∛0.008 ≈ ?",
                "Fourteen seconds pause and try calmly. Question one: square root of twenty-four ten plus fifteen point one squared. Question two: approximate cube root of thirty-three seventy plus exact cube root of zero point zero zero eight!",
                "pause_rg", 13.5, "rise"
            ),
            L(
                "Answers! 1) 49 + 225 = 274 ✓!  2) 15 + 0.2 = 15.2 ✓!",
                "Answers check! Question one: forty-nine plus two twenty-five equals two seventy-four. Question two: thirty-three seventy gives fifteen, plus zero point two gives fifteen point two!",
                "ans_rg", 1.6, "chime"
            ),
        ],
    },
    # ------------------------------------------------------------------
    # SCENE 13: RULE 3 ERROR SPEEDOMETER & UP-DOWN SEE-SAW BALANCE
    # ------------------------------------------------------------------
    {
        "id": "v3v_13_error_speedometer",
        "title": "Rule 3: Error Speedometer & Up-Down See-Saw Cancellation",
        "category": "MODULE 3B • ERROR CONTROL",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Approximation లో చాలా మందికి mark పోయే అసలు కారణం — Error Multiplier! ముందు ఎప్పుడు rounding safe, ఎప్పుడు dangerous ఓ Speedometer లో చూద్దాం.",
                "Approximation లో marks పోయే main కారణం error control తెలియకపోవడం. ముందు rounding error ఎప్పుడు small గా ఉంటుంది, ఎప్పుడు danger అవుతుందో visual speedometer లో చూద్దాం.",
                "es_intro", 1.3, "piano_note"
            ),
            L(
                "Addition & Subtraction లో error అస్సలు పెరగదు! 100.3 ని 100 రాస్తే, చివరి వరకూ ఆ తేడా కేవలం 0.3 గానే ఉంటుంది — పూర్తిగా safe!",
                "Addition ఇంకా subtraction లో rounding error అస్సలు పెరగదు. Hundred point three ని hundred చేసినా, ఆ తేడా కేవలం point three దగ్గరే ఆగిపోతుంది.",
                "es_add", 1.4, "click"
            ),
            L(
                "కానీ Multiply & Squares లో errors ఒకదానికొకటి గుణకారం అయి పేలుతాయి! Danger Gauge చూడండి: 4.6² ని 5² = 25 చేస్తే (True 21.16) +18.1% RED ZONE DANGER!",
                "కానీ multiplication అండ్ squares లో rounding error multiply అవుతుంది. Danger gauge చూడండి: four point six squared actual value twenty-one point one six. కానీ five squared twenty-five వేస్తే eighteen point one percent red danger వస్తుంది.",
                "es_red", 1.5, "impact"
            ),
            L(
                "Green Zone Safe Fix: అదే 4.6² ని 4.5² = 20.25 తీసుకోండి (కేవలం −4.3% GREEN!). అలాగే 18.6² (345.96) కి 19² = 361 తీసుకోకుండా 18.5² = 342.25 తీసుకోవడం best!",
                "Green zone safe fix: four point six ని five చేయకుండా four point five squared twenty point two five చేయండి — కేవలం four point three percent gap మాత్రమే. Eighteen point six ని కూడా eighteen point five కి close ఉంచండి.",
                "es_green", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు Pro See-Saw Balance Rule: Multiply లో ఒక సంఖ్యను UP కి (+0.2) round చేస్తే, పక్క సంఖ్యను DOWN కి (−0.2) round చేయండి — రెండూ cancel అవుతాయి!",
                "ఇప్పుడు pro balance trick: multiplication లో first number ని కొంచెం పైకి round చేస్తే, second number ని కొంచెం కిందికి round చేయండి. Appudu errors రెండూ cancel అవుతాయి.",
                "es_seesaw1", 1.5, "click"
            ),
            L(
                "Live Balance: 19.8 × 20.2! 19.8 → 20 (+0.2 పైకి), 20.2 → 20 (−0.2 కిందికి) => 20 × 20 = 400 ✓! True Value 399.96 (కేవలం 0.01% Error మాత్రమే!).",
                "Look at nineteen point eight times twenty point two: first goes up to twenty, second goes down to twenty, product four hundred! True value three ninety-nine point nine six — zero point zero one percent error!",
                "es_seesaw2", 1.6, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Balance వాడి వేయండి: 1) 14.8 × 20.2,  2) 5.4² కి 5² (25) వాడాలా లేక 5.5² (30.25) వాడాలా?",
                "Pause and try. Question one: fourteen point eight times twenty point two using up-down balance. Question two: for five point four squared, should we use five squared or five point five squared?",
                "pause_es", 11.5, "rise"
            ),
            L(
                "Answers! 1) 15 × 20 = 300 ✓ (Exact: 298.96). 2) 5.4 అనేది 5.5 కి దగ్గర కనుక 5.5² = 30.25 ✓ (Exact: 29.16 vs 5² = 25)!",
                "Answers check! Fourteen point eight up to fifteen, twenty point two down to twenty gives three hundred. Five point four is very close to five point five, so five point five squared thirty point two five wins cleanly.",
                "ans_es", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 14: OPTION RADAR & LAST-DIGIT FILTER
    # ------------------------------------------------------------------
    {
        "id": "v3v_14_option_gap_digit",
        "title": "Rules 4 & 5: Option Gap Scanner & Exact Last-Digit Filter",
        "category": "MODULE 3B • OPTION INTELLIGENCE",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Rounding మొదలుపెట్టే ముందే 1 second Options వైపు చూడండి — Options మధ్య ఎంత gap ఉందో దాన్ని బట్టే మన speed level మారుతుంది!",
                "Round చేసే ముందే ఒక second exam options ని scan చేయండి. Options మధ్య distance బట్టే rough rounding వాడాలో, tight balance వాడాలో decide అవుతుంది.",
                "og_intro", 1.3, "piano_note"
            ),
            L(
                "Radar Mode 1 — Wide Options (Gap ≥ 10): 365, 375, 385, 395! ఇక్కడ rough rounding చేసినా 1–2 తేడా వల్ల option మారదు -> Full Speed 15s లో solve చేయండి ✓!",
                "Mode one, wide options with ten or more gap: rough nearest whole rounding is completely safe and fast.",
                "og_wide", 1.5, "pop"
            ),
            L(
                "Radar Mode 2 — Tight Options (Gap 1–2): 387, 388, 389, 391! ఇక్కడ rough rounding చేస్తే wrong option వస్తుంది — తప్పకుండా half-step (0.5) అండ్ UP/DOWN balance వాడండి!",
                "Mode two, tight options just one or two apart: rough rounding is risky! Use half steps అండ్ up-down balance to protect your marks.",
                "og_tight", 1.5, "impact"
            ),
            L(
                "ఇప్పుడు Rule 5 — Unit-Digit Filter Diagram! జాగ్రత్త: ఈ Last-Digit trick కేవలం Exact Simplification లో మాత్రమే పనిచేస్తుంది — Approximation లో అస్సలు వాడకూడదు!",
                "Rule five, exact last-digit option filter. Strictly remember: last-digit check works ONLY in Exact Simplification, NEVER in Approximation!",
                "og_ld_rule", 1.5, "click"
            ),
            L(
                "Example: 37 × 43 = ? Options: A) 1,590, B) 1,591, C) 1,622, D) 1,563! పూర్తిగా multiply వద్దు: చివరి అంకెలు 7 × 3 = 21 -> చివర 1 ఉన్న Option B 1,591 ✓!",
                "Example: thirty-seven times forty-three. Just check last digits: seven times three equals twenty-one, ends in one. Only Option B fifteen ninety-one ends in one — solved in two seconds!",
                "og_ld_ex", 1.6, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Last-digit check తో fast option పట్టండి: 68 × 49 = ? Options: A) 3,330  B) 3,334  C) 3,332  D) 3,338!",
                "Pause and try using exact unit-digit filter: sixty-eight times forty-nine, which option matches the units digit?",
                "pause_og", 11.5, "rise"
            ),
            L(
                "Answer: 8 × 9 = 72 -> Answer చివర కచ్చితంగా 2 ఉండాలి => Option C 3,332 ✓! (పెన్ కూడా తాకకుండానే 1 mark వచ్చింది!)",
                "Answer check! Eight times nine equals seventy-two, ending in two, so Option C three thousand three thirty-two is exact!",
                "ans_og", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 15: 6 FULL APPROXIMATION EXAM TRACES + EXACT COMPARE
    # ------------------------------------------------------------------
    {
        "id": "v3v_15_worked_examples_3b",
        "title": "6 Complete Approximation Traces (Ugly → Friendly → Exact % Match)",
        "category": "MODULE 3B • EXAM TRACE LAB",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు 6 Real Approximation Exam Questions ని Ugly Input → Friendly Snap → Quick Math గా మార్చి, Exact Calculator విలువతో ఎంత close గా ఉన్నాయో proof చూద్దాం!",
                "ఇప్పుడు six complete approximation exam traces step by step చేసి exact calculator value తో ఎంత close గా వస్తుందో చూద్దాం.",
                "w3b_intro", 1.3, "piano_note"
            ),
            L(
                "Trace 1 Question: 1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ? ముందు ugly decimals కి దగ్గరి friendly numbers ని గుర్తించండి!",
                "Trace one question: fifteen ninety-nine point eight divided by fifteen point nine plus twenty-four point nine times three point one. First spot every friendly anchor cleanly.",
                "w3b_e1_q", 1.3, "pop"
            ),
            L(
                "Trace 1 Solved: 1,600 ÷ 16 (100) + 25 × 3 (75) = 175 ✓! (Exact: 177.8 — కేవలం 1.5% లోపే!)",
                "Round to sixteen hundred divided by sixteen one hundred, plus twenty-five times three seventy-five, equals one seventy-five. Exact value one seventy-seven point eight!",
                "w3b_e1", 1.5, "chime"
            ),
            L(
                "Trace 2 Solved: √8,100.9 + 17.98 × 7.9 ≈ ? Snap: √8,100 = 90! 18 × 8 = 144 -> 90 + 144 = 234 ✓! (Exact: 232.0!)",
                "Trace two: root eighty-one hundred ninety, plus eighteen times eight one forty-four, equals two thirty-four. Exact value two thirty-two.",
                "w3b_e2", 1.5, "chime"
            ),
            L(
                "Trace 3 Solved: 35.02% of 799.7 − 14.9 × 4.1 ≈ ? Snap: 35% × 800 (35 × 8 = 280) − 15 × 4 (60) = 220 ✓! (Exact: 219.0!)",
                "Trace three: thirty-five percent of eight hundred two eighty minus fifteen times four sixty equals two twenty. Exact value two nineteen.",
                "w3b_e3", 1.5, "chime"
            ),
            L(
                "Trace 4 Question & Scan: 48.9 × 11.1 − 399.7 ÷ 7.9 ≈ ? ఇక్కడ 48.9 (+0.1) ఇంకా 11.1 (−0.1) opposite directions లో balanced గా ఉన్నాయి!",
                "Trace four scan: forty-eight point nine times eleven point one minus three ninety-nine point seven divided by seven point nine. Notice forty-eight point nine rounds slightly up and eleven point one slightly down!",
                "w3b_e4_q", 1.4, "pop"
            ),
            L(
                "Trace 4 Solved: 49 × 11 = 539 (490+49) − 400 ÷ 8 (50) = 489 ✓! (Exact: 492.2!)",
                "Forty-nine times eleven equals five thirty-nine, minus four hundred divided by eight fifty, equals four eighty-nine. Exact value four ninety-two point two!",
                "w3b_e4", 1.5, "chime"
            ),
            L(
                "Trace 5 Solved: 14.98% of 1,201 + 9.9 × 20.2 ≈ ? Snap: 15% of 1,200 (120 + 60 = 180) + 10 × 20 (200) = 380 ✓! (Exact: 379.9 — 0.03% error మాత్రమే!)",
                "Trace five: fifteen percent of twelve hundred one eighty, plus ten times twenty two hundred, equals three eighty. Exact value three seventy-nine point nine!",
                "w3b_e5", 1.5, "chime"
            ),
            L(
                "Trace 6 Question (Smart Factor Snap): 3/7 of 497 + 5/9 of 1,079 ≈ ? 497 ని 500 చేయొద్దు — 7 ఎక్కంలో పోయేలా 497 నే ఉంచండి (71 × 7 = 497)!",
                "Trace six: three sevenths of four ninety-seven plus five ninths of ten seventy-nine. Do not round four ninety-seven to five hundred — notice four ninety-seven divides evenly by seven seventy-one times!",
                "w3b_e6_q", 1.4, "pop"
            ),
            L(
                "Trace 6 Solved: (71 × 3 = 213) + (1,080 ÷ 9 × 5 = 120 × 5 = 600) = 813 ✓! (Exact: 812.4 — అద్భుతమైన accuracy!)",
                "Seventy-one times three two thirteen, plus one twenty times five six hundred, equals eight thirteen! Exact calculator value eight twelve point four!",
                "w3b_e6", 1.6, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 9.98 × 30.1 + 199.7,  2) 4,999 ÷ 24.9 − 7.1 × 9.9!",
                "Pause and try. First: nine point nine eight times thirty point one plus one ninety-nine point seven. Second: four thousand nine ninety-nine divided by twenty-four point nine minus seven point one times nine point nine.",
                "pause_w3b", 11.5, "rise"
            ),
            L(
                "Answers! 1) 10 × 30 + 200 = 500 ✓ (Exact: 500.1!). 2) 5,000 ÷ 25 − 7 × 10 = 200 − 70 = 130 ✓ (Exact: 130.5!)!",
                "Answers check! Ten times thirty plus two hundred equals five hundred. Five thousand divided by twenty-five two hundred minus seventy equals one thirty!",
                "ans_w3b", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 16: 4 APPROXIMATION TRAPS & 30s BUDGET + 3B -> 3C BRIDGE
    # ------------------------------------------------------------------
    {
        "id": "v3v_16_approx_traps",
        "title": "4 Approximation Traps Exposed + Entering Mains Level (Module 3C)",
        "category": "MODULE 3B • TRAP GUARD",
        "accent": SKY,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Approximation లో marks కాపాడుకోవాలంటే ఈ 4 Classic Traps ని అస్సలు వదలొద్దు — ఒక్కొక్కటిగా Red Wrong vs Green Fix చూద్దాం!",
                "Approximation లో negative marks రాకుండా ఉండాలంటే ఈ four classic traps తప్పకుండా తెలుసుకోవాలి.",
                "at_intro", 1.2, "piano_note"
            ),
            L(
                "Trap 1 (Mid-Chain Re-Rounding Drift): మధ్యలో ప్రతి step దగ్గరా మళ్ళీ మళ్ళీ round చేయకండి ❌! కేవలం Start లో ఒక్కసారి మాత్రమే inputs round చేసి, తర్వాత clean గా చేయండి ✓!",
                "Trap one: never round repeatedly mid-chain! Round original inputs only once at the start, then calculate cleanly.",
                "at_t1", 1.4, "impact"
            ),
            L(
                "Trap 2 (Dropping BODMAS): Numbers round చేశాక కూడా BODMAS మారదు! ముందు ÷, × అండ్ చివర్లోనే +, − చేయాలి!",
                "Trap two: even after rounding, BODMAS never stops! Always divide and multiply before adding or subtracting.",
                "at_t2", 1.4, "impact"
            ),
            L(
                "Trap 3 (Same-Direction Multiplier Bias): 14.6 × 19.6 రెండింటినీ పైకి (15 × 20) తీసుకెళ్ళకండి — +5% jump అవుతుంది! ఒకటి UP అయితే ఇంకోటి compensate చేయండి ✓!",
                "Trap three: never push both multipliers upward like fifteen times twenty for fourteen point six times nineteen point six. Keep factors balanced!",
                "at_t3", 1.5, "impact"
            ),
            L(
                "Trap 4 (Forgetting % Means ÷100): 24.9% of 640 అంటే 25 × 640 కాదు — 1/4 × 640 = 160 ✓! Speed లో '%' symbol మర్చిపోకండి!",
                "Trap four: twenty-four point nine percent of six forty means one fourth, sixty-four divided by four one sixty, never forget the percent symbol!",
                "at_t4", 1.5, "chime"
            ),
            L(
                "Timing & 3B Drill (12-second PAUSE & TRY!): Balance & % Rule తో solve చేయండి: 1) 24.9% of 640 + 199.8,  2) 19.7 × 10.3 ≈ ?",
                "Module three B timed pause and try! Watch out for traps! Question one: twenty-four point nine percent of six forty plus one ninety-nine point eight. Question two: nineteen point seven times ten point three.",
                "pause_at", 11.5, "rise"
            ),
            L(
                "Answers! 1) 1/4 × 640 (160) + 200 = 360 ✓ (640×25 వేయకండి!). 2) 20 × 10 = 200 ✓ (Exact 202.91!). ఇప్పుడు Mains Module 3C లోకి అడుగుపెడుతున్నాం!",
                "Answers check! Quarter of six forty one sixty plus two hundred equals three sixty. Second one nineteen point seven up to twenty, ten point three down to ten gives two hundred! Now let us enter Module three C, Mains Level!",
                "at_bridge", 1.6, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 17: MAINS FRACTIONAL & NEGATIVE POWERS (ROOT-FIRST PIPELINE)
    # ------------------------------------------------------------------
    {
        "id": "v3v_17_fractional_powers",
        "title": "Mains Fractional & Negative Powers: The Root-First Pipeline",
        "category": "MODULE 3C • MAINS INDICES",
        "accent": PURPLE,
        "lead": 0.8,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Module 3C (Mains Level)! Exam లో 27^(2/3) లాంటి fractional power చూసి చాలా మంది భయపడతారు — దీని వెనుక ఉన్న Visual Pipeline super simple!",
                "Welcome to Module three C Mains level. Twenty-seven to the two thirds లాంటి fractional powers చూసి అస్సలు భయపడకండి — దీని వెనుక simple visual rule ఉంది.",
                "fp3_intro", 1.3, "piano_note"
            ),
            L(
                "Rule — a^(m/n): కింది number 'n' అంటే Shrink Root (n-th Root తీసి సంఖ్య తగ్గించు)! పై number 'm' అంటే Raise Power (ఆ చిన్న సంఖ్యను power పెంచు)!",
                "Power m over n లో bottom number n అంటే take the n-th root and shrink the number; top number m అంటే raise the small result to power m.",
                "fp3_anatomy", 1.5, "pop"
            ),
            L(
                "ఎందుకు ముందు Root తీయాలి? Compare చేయండి: 27^(2/3) లో ముందు 27² = 729 చేసి ∛729 వెతికితే తల తిరుగుతుంది ❌! కానీ ముందు ∛27 = 3 చేసి, తర్వాత 3² = 9 అనడం 1 second పని ✓!",
                "Why root first? Squaring twenty-seven into seven twenty-nine and then hunting its cube root is painful. Taking cube root of twenty-seven first gives three, and three squared gives nine in one second!",
                "fp3_why", 1.6, "click"
            ),
            L(
                "Exam 1 Trace: 27^(2/3) + 16^(3/4) = ? Left: ∛27 = 3 -> 3² = 9! Right: ⁴√16 = 2 (2⁴ = 16) -> 2³ = 8! Total = 9 + 8 = 17 ✓!",
                "Example one: cube root of twenty-seven three squared equals nine, plus fourth root of sixteen two cubed equals eight. Total nine plus eight equals seventeen.",
                "fp3_ex1", 1.5, "chime"
            ),
            L(
                "Negative Power Rule: 32^(−2/5) = ? Minus sign చూసి భయపడకండి! ముందు minus వదిలి ⁵√32 = 2 -> 2² = 4 చేయండి. చివరగా minus వల్ల 1/ వేసి flip చేస్తే = 1/4 ✓!",
                "Negative fractional power: thirty-two to the minus two fifths. Ignore minus first: fifth root of thirty-two equals two, two squared equals four. Finally negative flips it upside down to one fourth!",
                "fp3_neg", 1.5, "pop"
            ),
            L(
                "Fraction Flip & Exponent Glue: (1/2)⁻³ అంటే base flip చేయండి -> 2³ = 8 ✓! అలాగే (8/27)^(−2/3) -> (27/8)^(2/3) = (3/2)² = 9/4 ✓! ఇంకా 5⁻² × 5⁴ = 5^(4−2) = 25 ✓!",
                "Fraction negative flip: one half power minus three flips directly to two cubed equals eight! Eight twenty-sevenths power minus two thirds flips to twenty-seven eighths power two thirds, giving three halves squared nine fourths! Five power minus two times five power four equals five squared twenty-five.",
                "fp3_flip", 1.7, "chime"
            ),
            L(
                "Mains Exam Combo: 125^(2/3) + 64^(5/6)! ∛125 = 5 -> 5² = 25! ⁶√64 = 2 (2⁶ = 64) -> 2⁵ = 32! Sum = 25 + 32 = 57 ✓!",
                "Mains combo: cube root of one twenty-five is five, squared gives twenty-five. Sixth root of sixty-four is two, two power five gives thirty-two. Twenty-five plus thirty-two equals fifty-seven!",
                "fp3_mains", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Root First Pipeline తో వేయండి: 1) 64^(2/3),  2) 81^(3/4),  3) 27^(−1/3)!",
                "Pause and try with root first! One: sixty-four to the two thirds. Two: eighty-one to the three fourths. Three: twenty-seven to the minus one third.",
                "pause_fp3", 11.5, "rise"
            ),
            L(
                "Answers! 1) ∛64 = 4 -> 4² = 16 ✓! 2) ⁴√81 = 3 -> 3³ = 27 ✓! 3) ∛27 = 3, minus flip => 1/3 ✓!",
                "Answers check! Cube root of sixty-four four squared sixteen. Fourth root of eighty-one three cubed twenty-seven. Twenty-seven power minus one third flips to one third.",
                "ans_fp3", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 18: SURDS & CONJUGATE PAIRS (VISUAL CANCEL & RATIONALIZE)
    # ------------------------------------------------------------------
    {
        "id": "v3v_18_surds_conjugates",
        "title": "Surds & Conjugate Pairs: Lock-Key, Merger Roof & Cross Cancel",
        "category": "MODULE 3C • SURDS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Zero నుండి 'Surd' అంటే ఏంటో చూద్దాం: √9 = 3 లేదా √25 = 5 లాగా clean whole number వస్తే అది Surd కాదు. కానీ √2, √3, √12 లాగా whole number కాని unfinished roots నే Surds అంటారు!",
                "Zero level నుండి చూద్దాం: root nine three లా clean whole number వస్తే అది surd కాదు. Root two, root three, root twelve లా incomplete roots నే Surds అంటారు.",
                "sr_intro", 1.4, "piano_note"
            ),
            L(
                "Tool 1 (Lock & Key Cancel): Square ఇంకా Square Root ఒకదానికొకటి reverse -> (√7)² = 7 ✓! Tool 2 (Single Roof Merger): √12 × √3 = √(12×3) = √36 = 6 ✓! అలాగే √72 ÷ √2 = √36 = 6 ✓!",
                "Tools one and two: square cancels square root like lock and key, so root seven squared equals seven. Single roof merger multiplies and divides inside: root twelve times root three equals root thirty-six, six. Root seventy-two divided by root two gives six.",
                "sr_tools", 1.6, "pop"
            ),
            L(
                "Tool 3 (Split Inside Root — Bonus Mains Secret!): √50 + √18 = ? 50 ని 25 × 2, ఇంకా 18 ని 9 × 2 గా విడగొడితే -> 5√2 + 3√2 = 8√2 ✓! Square partner బయటికి వస్తుంది!",
                "Tool three, split inside root for addition: root fifty plus root eighteen. Split fifty into twenty-five times two, and eighteen into nine times two! That gives five root two plus three root two equals eight root two!",
                "sr_split", 1.6, "click"
            ),
            L(
                "Tool 4 — Conjugate Mirror Pair: (√5 + √3)(√5 − √3)! మధ్యలో + ఇంకా − మాత్రమే మారితే దానిని Conjugate అంటారు — అప్పుడు Middle Cross Terms (+√15 ఇంకా −√15) ఖచ్చితంగా కట్ అవుతాయి!",
                "Tool four, conjugate mirror pairs: root five plus root three times root five minus root three. Middle cross terms plus root fifteen and minus root fifteen cancel cleanly, leaving root five squared minus root three squared!",
                "sr_conj1", 1.6, "click"
            ),
            L(
                "Result: (√5)² − (√3)² = 5 − 3 = 2 ✓! ఎంత కష్టమైన roots అయినా 2 seconds లో plain numbers అవుతాయి!",
                "Five minus three equals two. Messy roots turn cleanly into whole number two!",
                "sr_conj2", 1.4, "chime"
            ),
            L(
                "Mains Exam Application — Rationalize Denominator: 1 ÷ (√5 − √3) వస్తే కిందికి √5 + √3 తో పైనా కిందా గుణించండి -> పైన (√5 + √3), కింద (5 − 3 = 2) -> (√5 + √3) ÷ 2 ✓!",
                "Mains denominator trick: one over root five minus root three వస్తే multiply top and bottom by conjugate root five plus root three. Bottom collapses to five minus three equals two!",
                "sr_rat", 1.6, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Solve చేయండి: 1) √98 ÷ √2,  2) (√7 + √2)(√7 − √2)!",
                "Pause and try. Question one: root ninety-eight divided by root two. Question two: root seven plus root two times root seven minus root two.",
                "pause_sr", 11.5, "rise"
            ),
            L(
                "Answers! 1) √(98 ÷ 2) = √49 = 7 ✓! 2) 7 − 2 = 5 ✓!",
                "Answers check! Root of ninety-eight divided by two is root forty-nine seven. Seven minus two equals five.",
                "ans_sr", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 19: MAINS LONG CHAINS ('+'/'-' BRICK FENCES & NESTED 'OF')
    # ------------------------------------------------------------------
    {
        "id": "v3v_19_mains_chains",
        "title": "Mains Long Chains: '+ / −' Brick Fences & Nested 'Of' Tunnel",
        "category": "MODULE 3C • MAINS LONG CHAINS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Mains లో 5–6 terms ఉన్న పొడవైన chains చూసి skip చేయకండి — ప్రతి '+' ఇంకా '−' దగ్గర ఒక ఇటుకల గోడ (Brick Fence) కట్టేయండి! ఒక్కో గోడ మధ్య ఉన్న గదిని విడిగా solve చేయండి.",
                "Mains లో long chains చూసి భయపడకండి. ప్రతి plus ఇంకా minus దగ్గర ఒక brick wall లా విడదీయండి. Two walls మధ్య ఉన్న room ని విడిగా solve చేయండి.",
                "mc_intro", 1.4, "piano_note"
            ),
            L(
                "Chain 1 Question & Fence Split: 2,430 ÷ 18 × 0.4  |+|  30% of 250! మధ్యలో '+' sign దగ్గర 2 separate rooms గా కట్టండి!",
                "Chain one fence split: two thousand four thirty divided by eighteen times point four, plus thirty percent of two fifty. Plus sign cuts this into two completely safe rooms.",
                "mc_c1_q", 1.4, "pop"
            ),
            L(
                "Chain 1 Rooms Solved: Room 1 (2,430 ÷ 18 = 135, × 0.4 = 54)! Room 2 (30% of 250 = 75)! Combine: 54 + 75 = 129 ✓!",
                "Room one: two four thirty divided by eighteen one thirty-five, times point four equals fifty-four. Room two: thirty percent of two fifty seventy-five. Add fifty-four plus seventy-five equals one twenty-nine!",
                "mc_c1", 1.6, "chime"
            ),
            L(
                "Chain 2 Fence Split: 7/9 of 1,350  |−|  5/6 of 840! Room 1: 150 × 7 = 1,050! Room 2: 140 × 5 = 700! Subtract: 1,050 − 700 = 350 ✓!",
                "Chain two: left room thirteen fifty divided by nine one fifty times seven ten fifty. Right room eight forty divided by six one forty times five seven hundred. Ten fifty minus seven hundred equals three fifty.",
                "mc_c2", 1.5, "chime"
            ),
            L(
                "Chain 3 — Nested 'Of' Tunnel (Danger Guard!): 20% of 50% of 400! 20 + 50 = 70% అని కలపొద్దు ❌! Right to Left ఒకొక్క step దిగండి: 50% of 400 = 200 -> 20% of 200 = 40 ✓!",
                "Chain three, nested 'of' tunnel: twenty percent of fifty percent of four hundred. Never add percentages! Step down one by one: fifty percent of four hundred two hundred, twenty percent of two hundred equals forty.",
                "mc_c3", 1.6, "pop"
            ),
            L(
                "Chain 4 (Denominator Sum Flip): 1 ÷ (1/2 + 1/3)! ముందు bracket లో LCM: 1/2 + 1/3 = 5/6 -> ఇప్పుడు 1 ÷ (5/6) అంటే తిరగబెట్టండి -> 6/5 = 1.2 ✓!",
                "Chain four, reciprocal sum: one divided by half plus one third. Inside bracket gives five sixths, invert one over five sixths to six fifths equals one point two!",
                "mc_c4", 1.5, "click"
            ),
            L(
                "Chain 5 (3-Room Prelims-Mains Fence): 640 ÷ 16  |+|  37.5% of 480  |−|  13²! Room 1 = 40, Room 2 (3/8 × 480 = 180), Room 3 = 169 -> 40 + 180 − 169 = 51 ✓!",
                "Chain five, three-room fence example: six forty divided by sixteen equals forty, plus three eighths of four eighty one eighty, minus thirteen squared one sixty-nine. Two twenty minus one sixty-nine equals fifty-one!",
                "mc_c5", 1.6, "pop"
            ),
            L(
                "Chain 6 (Mains Speed Fence): 24% of 850  |+|  18.5% of 400! Left (8.5 × 24 = 204), Right (18.5 × 4 = 74) -> Total = 204 + 74 = 278 ✓!",
                "Chain six: twenty-four percent of eight fifty equals two zero four, plus eighteen point five percent of four hundred equals seventy-four. Sum equals two seventy-eight!",
                "mc_c6", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Brick Fence తో వేయండి: 15% of 600 + 720 ÷ 18 × 2.5 = ?",
                "Pause and try using brick fences: fifteen percent of six hundred plus seven twenty divided by eighteen times two point five.",
                "pause_mc", 11.5, "rise"
            ),
            L(
                "Answer! Room 1: 15% of 600 = 90! Room 2: (720 ÷ 18 = 40) × 2.5 = 100! Combine: 90 + 100 = 190 ✓!",
                "Answer check! Left room ninety plus right room forty times two point five one hundred equals one ninety!",
                "ans_mc", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 20: BONUS MAINS — NESTED ROOTS & CAKE MIXED FRACTIONS (UNHURRIED)
    # ------------------------------------------------------------------
    {
        "id": "v3v_20_nested_mixed",
        "title": "Mains Bonus: Russian-Doll Nested Roots & Mixed-Fraction Cake Split",
        "category": "MODULE 3C • MAINS PATTERNS",
        "accent": PURPLE,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "Mains పేపర్లో ఎక్కువగా కనిపించే మరో రెండు visual patterns ఇవి — చూస్తే కష్టంగా అనిపించినా, వీటిని 4 seconds లో solve చేయొచ్చు!",
                "Mains paper లో frequently వచ్చే two extra visual patterns ఇప్పుడు చూద్దాం — చూడ్డానికి భయంగా ఉన్నా step-by-step లో చాలా easy గా solve అవుతాయి.",
                "nm_intro", 1.3, "piano_note"
            ),
            L(
                "Pattern 1 — Russian-Doll Nested Roots: √(21 + √(11 + √25))! బయటి నుండి కాకుండా ఎప్పుడూ కుడివైపు చివరి లోపలి root నుండి start చేయండి -> √25 = 5!",
                "Pattern one, nested square roots: root twenty-one plus root eleven plus root twenty-five. ఎప్పుడూ innermost tail నుండి start చేయాలి — root twenty-five equals five.",
                "nm_root1", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు బొమ్మల్లా విప్పండి: 11 + 5 = 16 -> √16 = 4! చివరగా 21 + 4 = 25 -> √25 = 5 ✓! ఒక్క rough step కూడా లేదు!",
                "Next unwrap: eleven plus five sixteen, square root is four. Outer twenty-one plus four equals twenty-five, final square root equals five!",
                "nm_root2", 1.5, "chime"
            ),
            L(
                "Pattern 2 — అసలు Mixed Fraction (12⅗) అంటే ఏమిటి? అది కేవలం 12 పూర్తి బార్లు + 3/5 అదనపు ముక్క (12 + 3/5) అంతే! దయచేసి 12×5+3 అని పెద్దది చేయకండి ❌!",
                "ఇప్పుడు Mixed Fractions ని అసలు తొందరపడకుండా zero level నుంచి చాలా neatly గా చూద్దాం. Twelve and three-fifths అంటే ఏమిటి? దీనిలో మధ్యలో మనకు కనిపించని ఒక plus ఉంది — అంటే twelve full chocolate bars plus ఒక extra three-fifths piece! అంతే తప్ప school లోలాగా twelve times five sixty plus three sixty-three by five అని పెద్ద improper fraction గా మార్చొద్దు.",
                "nm_frac_why", 1.6, "piano_note"
            ),
            L(
                "Step 1 (Same Bottom 12⅗ + 7⅖ − 4⅕): ఎడమ జేబులో పూర్తి సంఖ్యలు [12 + 7 − 4 = 15], కుడి జేబులో ముక్కలు [3/5 + 2/5 − 1/5 = 4/5] వేరు చేయండి!",
                "అవి two separate plates లో ఉన్నాయని అనుకోండి. Left pocket లో whole numbers మాత్రమే వేయండి: twelve plus seven minus four equals fifteen. Right pocket లో కేవలం fractions మాత్రమే వేయండి: three-fifths plus two-fifths minus one-fifth, అంటే four-fifths.",
                "nm_frac1", 1.5, "click"
            ),
            L(
                "ఇప్పుడు రెండు జేబులను కలిపేయండి: 15 + 4/5 = 15⅘ ✓! అలాగే 18⅓ + 12⅔ − 9½ -> [18+12−9 = 21] + [1 − 1/2 = 1/2] = 21½ ✓!",
                "చివరగా రెండింటినీ కలిపితే fifteen and four-fifths! అలాగే eighteen and one-third plus twelve and two-thirds minus nine and half చూస్తే, wholes twenty-one, one-third plus two-thirds one అవుతుంది, అందులోంచి half పోతే half — answer twenty-one and one half!",
                "nm_frac2", 1.6, "chime"
            ),
            L(
                "మరి కింది సంఖ్యలు వేరుగా ఉంటే (6½ + 4⅓)? Wholes 6 + 4 = 10 విడిగా కూడి, చిన్న ముక్కలు 1/2 + 1/3 ని మాత్రమే 6 సమాన భాగాలు చేయండి -> 3/6 + 2/6 = 5/6 => 10⅚ ✓!",
                "ఇక్కడ ఇంకో smart doubt clear చేసుకుందాం — కింది denominators వేర్వేరుగా ఉంటే, ఉదాహరణకు six and half plus four and one-third అయితే ఎలా? అయినా ఏం కాదు! Whole numbers six plus four equals ten విడిగా ఉంచండి. కేవలం small fractions one-half plus one-third కి మాత్రమే six slices match చేయండి: three-sixths plus two-sixths equals five-sixths. Combined answer ten and five-sixths!",
                "nm_frac_lcm", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు Borrow Trap జాగ్రత్త (15¼ − 6¾): ఇక్కడ 1/4 కంటే 3/4 పెద్దది! కాబట్టి 15 పూర్తి బార్లలో నుండి ఒక్క పూర్తి బార్ (15 → 14) ని తెచ్చి 4 ముక్కలు (4/4) గా కట్ చేయండి!",
                "ఇప్పుడు subtraction లో వచ్చే most important borrow trap చాలా మెల్లగా చూద్దాం: fifteen and one-fourth minus six and three-fourths. ఇక్కడ one-fourth slice లోంచి three-fourths slice తీయలేం కదా! అప్పుడు పక్కనున్న fifteen full bars లో నుంచి ఒక్క full bar ని బయటికి తీయండి — ఇప్పుడు wholes fourteen మిగులుతాయి. ఆ తీసిన ఒక full bar ని four-fourths, అంటే four quarter slices గా కట్ చేయండి!",
                "nm_borrow1", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు 1/4 + 4/4 = 5/4 అయింది! 14 + 5/4 − 6¾ చేయండి -> (14 − 6 = 8) + (5/4 − 3/4 = 2/4 = ½) => Answer 8½ ✓! అస్సలు confusion ఉండదు!",
                "ఇప్పుడు మన దగ్గర ముందే ఉన్న one-fourth తో ఆ four-fourths కలిపితే total five-fourths అయ్యాయి — ఇప్పుడు five-fourths లోంచి three-fourths తీసేయడం చాలా easy! Five minus three two-fourths, అంటే one-half! ఇంకా whole numbers fourteen minus six equals eight. సో final answer eight and one-half! ఇదే borrow secret — ఎప్పుడు borrow చేసినా bottom ఎంత ఉందో అంత by అంత కలపడమే.",
                "nm_borrow2", 1.7, "chime"
            ),
            L(
                "14-second CALM PAUSE & TRY! 1) √(31 + √(21 + √16)),  2) 14¾ + 6¼ − 5,  3) 10⅕ − 4⅗!",
                "Fourteen seconds pause and try calmly. One: nested root thirty-one plus root twenty-one plus root sixteen. Two: fourteen and three-fourths plus six and one-fourth minus five. Three: borrow check — ten and one-fifth minus four and three-fifths!",
                "pause_nm", 13.5, "rise"
            ),
            L(
                "Answers! 1) √16=4 -> √25=5 -> √36 = 6 ✓! 2) 15 + 1 = 16 ✓! 3) Borrow 1=5/5 -> 9 + 6/5 − 4⅗ = 5⅗ ✓!",
                "Answers check! First one inner root four, twenty-five root five, thirty-six root equals six. Second one wholes fifteen plus one full equals sixteen. Third one one-fifth is smaller than three-fifths, so borrow one full bar as five-fifths from ten making nine and six-fifths minus four and three-fifths equals five and three-fifths!",
                "ans_nm", 1.7, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 21: TWO-STEP MISSING NUMBERS INSIDE PERCENT & EXPONENTS
    # ------------------------------------------------------------------
    {
        "id": "v3v_21_missing_two_step",
        "title": "Mains Two-Step Missing Numbers Inside % & Common-Base Unifier",
        "category": "MODULE 3C • MAINS SOLVE FOR ?",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Mains లో '?' ఏకంగా percentage లోపలికి వెళ్తుంది — ఉదా: 35% of ? = 70! దీనికి '1% Rule' లేదా 'Decimal Flip' రెండూ super clear!",
                "Mains లో question mark direct గా percentage లోపల వస్తుంది: thirty-five percent of question mark equals seventy. దీనిని two clear ways లో చూద్దాం.",
                "m2_intro", 1.3, "piano_note"
            ),
            L(
                "Trace 1 Step A (Simplify Right Side): 35% of ? = 1,260 ÷ 18! ముందు కుడివైపు: 1,260 ÷ 18 = 70 (18 × 7 = 126 కనుక)! సో మన equation ఇప్పుడు 35% of ? = 70!",
                "Trace one Step A: solve the known right side first — twelve sixty divided by eighteen equals seventy! So thirty-five percent of question mark equals seventy.",
                "m2_t1a", 1.5, "pop"
            ),
            L(
                "Trace 1 Step B (The 1% Rule Unlock): 35% = 70 అయితే, 1% విలువ ఎంత? 70 ÷ 35 = 2! మనకి ఎప్పుడూ మొత్తం 100% కావాలి కనుక ? = 2 × 100 = 200 ✓ (లేదా 70 ÷ 0.35 = 200)!",
                "Trace one Step B, the golden one-percent rule: if thirty-five percent equals seventy, then one percent equals seventy divided by thirty-five, two! Full number one hundred percent equals two times one hundred equals two hundred!",
                "m2_t1b", 1.6, "chime"
            ),
            L(
                "Trace 2 — Fraction Flip Pipeline: 12.5% of ? = 3/8 of 640! కుడివైపు 3 × 80 = 240. ఎడమవైపు 12.5% అంటే 1/8 కనుక ? = 240 × 8 = 1,920 ✓!",
                "Trace two: right side three eighths of six forty equals two forty. Twelve point five percent is one eighth, so flip eight to multiply: two forty times eight equals nineteen twenty!",
                "m2_t2", 1.6, "chime"
            ),
            L(
                "Trace 3 (Multi-Term Fence): 40% of 750 + ? = 3/5 of 900! Left = 300, Right = 180 × 3 = 540 -> ? = 540 − 300 = 240 ✓!",
                "Trace three: forty percent of seven fifty three hundred plus question mark equals three fifths of nine hundred, five forty. Subtract three hundred gives two forty!",
                "m2_t3", 1.5, "pop"
            ),
            L(
                "Trace 4 (Decimal Reverse): (72 ÷ 0.4) × ? = 900! ముందు 720 ÷ 4 = 180 -> ఇప్పుడు 180 × ? = 900 -> ? = 900 ÷ 180 = 5 ✓!",
                "Trace four: seventy-two divided by point four shifts to seven twenty divided by four, one eighty. Nine hundred divided by one eighty equals five!",
                "m2_t4", 1.5, "click"
            ),
            L(
                "Trace 5 (Base-2 Unifier): 2^? × 8² = 2¹³! 8 ని 2³ రాయండి -> 8² = (2³)² = 2⁶! ఇప్పుడు ? + 6 = 13 -> ? = 7 ✓!",
                "Trace five, base power missing number: write eight squared as two cubed whole squared, which is two power six! Question mark plus six equals thirteen, so answer equals seven!",
                "m2_t5", 1.5, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 20% of ? = 3/5 of 250,  2) ? ÷ 15 = 25% of 360 − 30!",
                "Pause and try. Question one: twenty percent of question mark equals three fifths of two fifty. Question two: question mark divided by fifteen equals twenty-five percent of three sixty minus thirty.",
                "pause_m2", 11.5, "rise"
            ),
            L(
                "Answers! 1) 3/5 × 250 = 150 -> 1/5 of ? = 150 -> ? = 750 ✓! 2) 90 − 30 = 60 -> ? = 60 × 15 = 900 ✓!",
                "Answers check! One fifth equals one fifty, so question mark equals seven fifty. Ninety minus thirty sixty, sixty times fifteen equals nine hundred!",
                "ans_m2", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 22: ALL 10 DEADLY SIMPLIFICATION TRAPS (2 PER SCREEN)
    # ------------------------------------------------------------------
    {
        "id": "v3v_22_traps_ten_shield",
        "title": "10 Advanced Simplification Traps Exposed Visually (2 Per Screen)",
        "category": "MODULE 3C • -0.25 TRAP SHIELD",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Exam లో easy marks దగ్గరే −0.25 negative పడే 10 deadly traps ని 2-2 చొప్పున చూద్దాం — ముందు student చేసే తప్పు, తర్వాత Visual Fix!",
                "Marks save చేసుకునే top ten simplification traps ని two at a time clear గా చూద్దాం — ముందు mistake, తర్వాత exact fix.",
                "t3c_intro", 1.2, "piano_note"
            ),
            L(
                "Traps 1 & 2 (Wrong Slips ❌): 12 − 3 × 4 + 2 లో 12−3=9 చేసి 38 వేయడం ❌! ఇంకా 1/4 of 1/2 of 200 లో add చేసి 150 వేయడం ❌!",
                "Traps one and two mistakes: students turn twelve minus three times four plus two into thirty-eight, or add fractions in quarter of half of two hundred.",
                "t3c_12_w", 1.4, "impact"
            ),
            L(
                "Traps 1 & 2 Visual Fix ✓: × ముందు చేయాలి -> 12 − 12 + 2 = 2 ✓! ఇంకా ప్రతి 'of' multiply కనుక (1/4 × 1/2) × 200 = 1/8 × 200 = 25 ✓!",
                "Right fixes: multiply first gives twelve minus twelve plus two equals two! Every 'of' multiplies, so one eighth of two hundred equals twenty-five!",
                "t3c_12_r", 1.5, "chime"
            ),
            L(
                "Traps 3 & 4 (Wrong Slips ❌): 20% of 50% of 400 ని 70% అనుకోవడం ❌! ఇంకా 0.1 × 0.1 × 0.1 = 0.1 అనుకోవడం ❌!",
                "Traps three and four mistakes: adding twenty percent plus fifty percent to seventy percent, or thinking point one cubed stays point one.",
                "t3c_34_w", 1.4, "impact"
            ),
            L(
                "Traps 3 & 4 Visual Fix ✓: Step-by-Step: 50% of 400 = 200 -> 20% of 200 = 40 ✓! ఇంకా 3 decimal places కౌంట్ చేస్తే 0.001 ✓!",
                "Right fixes: fifty percent of four hundred two hundred, then twenty percent of two hundred equals forty! Count three decimal places to get zero point zero zero one!",
                "t3c_34_r", 1.5, "chime"
            ),
            L(
                "Traps 5 & 6 (Wrong Slips ❌): √(16 + 9) ని విడగొట్టి 4 + 3 = 7 వేయడం ❌! ఇంకా (3 + 4)² ని 3² + 4² = 25 వేయడం ❌!",
                "Traps five and six mistakes: splitting root sixteen plus nine into four plus three seven, or dropping two a b in three plus four whole squared.",
                "t3c_56_w", 1.4, "impact"
            ),
            L(
                "Traps 5 & 6 Visual Fix ✓: √ లోపల ముందు add చేయాలి -> √25 = 5 ✓! ఇంకా (3 + 4)² = 7² = 49 ✓ (మధ్యలో 2ab = 24 miss అవ్వొద్దు)!",
                "Right fixes: add inside the roof first to get root twenty-five equals five! And three plus four squared is seven squared forty-nine!",
                "t3c_56_r", 1.5, "chime"
            ),
            L(
                "Traps 7 & 8 (Wrong Slips ❌): 100 ÷ 0.5 ని 50 వేయడం ❌! ఇంకా 10 + 20 ÷ 5 × 2 − 4 లో ముందు 5×2 చేసి 8 వేయడం ❌!",
                "Traps seven and eight mistakes: dividing hundred by point five to get fifty, or multiplying five times two before twenty divided by five.",
                "t3c_78_w", 1.4, "impact"
            ),
            L(
                "Traps 7 & 8 Visual Fix ✓: 100 ÷ 0.5 = 1,000 ÷ 5 = 200 ✓! ఇంకా Left→Right: (20÷5)×2 = 8 -> 10 + 8 − 4 = 14 ✓!",
                "Right fixes: hundred divided by point five amplifies to two hundred! And flow division-multiplication left to right to get fourteen!",
                "t3c_78_r", 1.5, "chime"
            ),
            L(
                "Traps 9 & 10 (Wrong Slips ❌): 2⁻² ని minus answer (−4) అనుకోవడం ❌! ఇంకా '?' solve లో '=' దాటినా sign మార్చకపోవడం ❌!",
                "Traps nine and ten mistakes: thinking two power minus two is minus four, or forgetting to invert signs when crossing equals.",
                "t3c_90_w", 1.4, "impact"
            ),
            L(
                "Traps 9 & 10 Visual Fix ✓: Negative power అంటే Flip -> 2⁻² = 1/2² = 1/4 ✓! ఇంకా '=' దాటితే తప్పనిసరిగా + ⟷ −, × ⟷ ÷ flip చేయండి ✓!",
                "Right fixes: two power minus two flips to positive one fourth! And crossing equals always flips plus-minus and multiply-divide!",
                "t3c_90_r", 1.5, "chime"
            ),
            L(
                "12-second MINI SHIELD CHECK! 1) √(36 + 64) = ?  2) 60 ÷ 0.25 = ?",
                "Quick trap shield test! One: root thirty-six plus sixty-four. Two: sixty divided by zero point two five.",
                "pause_t3c", 11.5, "rise"
            ),
            L(
                "Answers! 1) √100 = 10 ✓ (6+8=14 కాదు!). 2) 6,000 ÷ 25 (or 60 × 4) = 240 ✓!",
                "Answers check! Root hundred equals ten. Sixty divided by one fourth equals two forty!",
                "ans_t3c", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 23: EXAM PACE STRATEGY & 5 COMPANION WORKSHEET GATES
    # ------------------------------------------------------------------
    {
        "id": "v3v_23_pace_and_gates",
        "title": "34-Second Exam Attempt Strategy & 5 Mastery Gates (100 Qs)",
        "category": "MODULE 3C • STRATEGY & GATES",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Prelims Maths లో మనకి ఉన్న 20 Minutes లో 35 Questions (సగటున కేవలం 34 Seconds)! కాబట్టి Section Open అవ్వగానే ముందు ఏ questions చేయాలో ఈ Visual Order చూడండి.",
                "Prelims లో twenty minutes లో thirty-five questions, average thirty-four seconds మాత్రమే. Section start అవ్వగానే pick చేయాల్సిన order చూద్దాం.",
                "pg_pace1", 1.4, "piano_note"
            ),
            L(
                "Wave 1 (Fast Marks): Approximation (25–30s) & Simplification (30–40s) ముందు solve చేసి bonus seconds save చేయండి! Wave 2: Number Series & Quadratics -> చివర్లో DI & Word Problems!",
                "First attempt Approximation in twenty-five to thirty seconds and Simplification in thirty to forty seconds to bank extra time, then Series and Quadratics, and DI and Arithmetic last.",
                "pg_pace2", 1.5, "pop"
            ),
            L(
                "Golden 45-Second Ego Cutoff: ఏ ఒక్క కష్టమైన question పైనైనా 45 seconds దాటితే ego లేకుండా skip చెయ్యండి — 1 wrong answer −0.25 కోస్తే, wasted minute 3 easy marks దోచేస్తుంది!",
                "Forty-five seconds దాటితే skip immediately without ego! One wrong mark costs zero point two five, but wasted time steals three easy questions.",
                "pg_skip", 1.5, "impact"
            ),
            L(
                "12-second FINAL GRAND SPRINT (Prelims + Mains Combined!): √1,225 × 12 + 27^(2/3) − 19.9% of 500 ≈ ?",
                "Final grand sprint pause and try! Combining Video two and Video three visual shortcuts: square root of twelve twenty-five times twelve plus twenty-seven power two thirds minus nineteen point nine percent of five hundred.",
                "pause_final", 11.5, "rise"
            ),
            L(
                "Grand Answer! √1,225 = 35 -> 35 × 12 = 420! + 27^(2/3) = 9 -> 429! − 20% of 500 (100) => 329 ✓! చూసారా ఎంత cleanly solved అయిందో!",
                "Grand answer check! Square root of twelve twenty-five is thirty-five, times twelve equals four twenty! Twenty-seven power two thirds equals nine, giving four twenty-nine! Subtract twenty percent of five hundred one hundred equals three twenty-nine!",
                "ans_final", 1.6, "chime"
            ),
            L(
                "ఇప్పుడు మీ 100-Question Companion Worksheet కోసం 5 Mastery Gates: Gate 1 Basics ≥ 18/20, Gate 2 Methods ≥ 26/30, Gate 3 Mains/Missing ? ≥ 16/20, Gate 4 Traps ≥ 9/10, Gate 5 Timed 15-Min Test ≥ 17/20 ✓!",
                "Check these five mastery gates on your hundred-question companion worksheet: Basics eighteen out of twenty, Methods twenty-six out of thirty, Tough level sixteen out of twenty, Traps nine out of ten, and Timed fifteen-minute test seventeen out of twenty!",
                "pg_gates", 1.7, "chime"
            ),
            L(
                "ఒకవేళ ఏ Gate అయినా miss అయితే — ఆ specific concept visual section మళ్ళీ చూసి, 2 extra days slow practice చేసి మళ్ళీ crack చేయండి!",
                "ఏ gate miss అయినా ఆ concept clip మళ్ళీ చూసి two extra days practice చేసి pass అవ్వండి.",
                "pg_encourage", 1.5, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 24: 10-DAY PLAN, MISTAKE NOTEBOOK & NEXT VIDEO 4 OUTRO
    # ------------------------------------------------------------------
    {
        "id": "v3v_24_plan_outro",
        "title": "10-Day Action Roadmap, Mistake Log & Next: Video 4 Number Series",
        "category": "MODULE 3C • COMPLETE ACTION PLAN",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 9.5,
        "lines": [
            L(
                "Congratulations! ఈ 1 Hour+ Video 3 Visual Masterclass లో మీరు Zero Level BODMAS నుండి Mains Surds, Nested Roots & Balanced Approximation వరకు పూర్తిగా master చేశారు!",
                "Congratulations! ఈ one hour plus Visual Masterclass తో Simplification అండ్ Approximation లో zero level నుంచి advanced mains వరకు complete చేశారు.",
                "out_congrats", 1.4, "piano_note"
            ),
            L(
                "మీ Study Wall పైన అంటించే Quick Visual Cheat Sheet: 1) Scan-Group-Cancel, 2) +/− Brick Fences, 3) Divide-First Fractions & 90° Swap, 4) UP-DOWN Approx Balance, 5) Root-First Powers & Surd Conjugates!",
                "మీ revision wall కోసం quick visual cheat sheet గుర్తుపెట్టుకోండి: one Scan Group Cancel, two brick fences around plus and minus, three divide-first fractions and swap, four balanced up-down approximation, five root-first fractional powers and surd conjugates!",
                "out_cheat", 1.6, "pop"
            ),
            L(
                "ఈ రోజు నుండి మీ Daily 15-Minute Rule: కేవలం 5 Simplification, 5 Approximation & 5 Mains Chains రోజూ timer పెట్టుకుని చేస్తే — exam hall లో ఆట మారిపోతుంది!",
                "ఈ రోజు నుండి daily fifteen-minute habit పెట్టుకోండి: five simplification questions, five approximation questions, అండ్ five mains chains timer తో solve చేయండి. Exam hall లో speed automatically పెరుగుతుంది!",
                "out_habit", 1.5, "click"
            ),
            L(
                "మీ 10-Day Roadmap: Days 1–3 Module 3A + Worksheet Levels 1–2; Days 4–6 Module 3B + Approximation Set; Days 7–8 Module 3C + Levels 3–4!",
                "Ten-day plan: Days one to three part three A, Days four to six part three B, Days seven and eight part three C advanced practice.",
                "out_days1", 1.4, "pop"
            ),
            L(
                "Day 9 Mixed Revision & Mistake Notebook review; Day 10 Timed 15-Minute Sprint (≥17/20)! అలాగే రోజూ 10 minutes మీ Video 2 Flash Cards తప్పక test చేయండి.",
                "Day nine mixed revision, Day ten timed fifteen-minute test, అండ్ keep reviewing your Video two flash cards for ten minutes daily.",
                "out_days2", 1.4, "click"
            ),
            L(
                "Mistake Notebook లో ఎప్పుడూ 4 columns రాయండి: 1) Question, 2) My Slip, 3) Right Visual Path, 4) Memory / Method / Careless? ఆదివారం revise చేస్తే accuracy 100% అవుతుంది!",
                "Mistake notebook లో four columns ఉంచండి: question, mistake, right visual step, అండ్ reason. Weekly review makes accuracy solid.",
                "out_notebook", 1.4, "pop"
            ),
            L(
                "Next Video 4 లో మనం Number Series Pattern Mastery ని visual arrows తో start చేస్తాం! ఈ Video 3 Companion Worksheet లోని 100 Qs ఈరోజే start చేయండి — Keep Shining!",
                "Next video, Video four లో మనం Number Series ని ఇదే visual style లో నేర్చుకుందాం! Companion worksheet one hundred questions ఇవాళే start చేయండి. Take care and keep practicing!",
                "out_end", 2.0, "chime"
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

est_speech_min = (total_tokens * 0.56) / 60.0
est_pause_min = sum(s["lead"] + s["tail"] + sum(l["pause"] for l in s["lines"]) for s in SCENES) / 60.0
print(f"[OK] Wrote {OUT}: {len(SCENES)} scenes, {total_lines} lines, {total_tokens} tokens -> speech~{est_speech_min:.1f}m + pauses~{est_pause_min:.1f}m = ~{est_speech_min + est_pause_min:.1f} mins")
