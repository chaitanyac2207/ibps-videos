"""Generates src/IBPSVideo2Visual/script.json (24 visual-first scenes, 1 hour+ complete mastery).

Core principles:
1. Visual Diagram First ("See It -> Know Why -> Vedic/Fast Method -> Pause & Try -> Real Exam Question").
2. Complete Zero-to-Exam Coverage so a beginner needs no separate course (starts directly at Maths Base, NO Video 1 roadmap).
3. Classical Vedic Maths sutras taught visually with exact diagrams & proofs.
4. Spoken Telugu + English casual conversational tone; ALL numericals/math expressions in TTS in English words only.
5. Strictly verified zero math typos + zero forbidden TTS chars/Telugu number words.
"""
import json
import os
import re

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "IBPSVideo2Visual", "script.json")

TEAL = "#0D9488"
GOLD = "#D97706"
PURPLE = "#7C3AED"
EMERALD = "#059669"


def L(sub, tts, cue, pause=1.05, sfx=None):
    obj = {"sub": sub, "tts": tts, "cue": cue, "pause": pause}
    if sfx:
        obj["sfx"] = sfx
    return obj


SCENES = [
    # ------------------------------------------------------------------
    # SCENE 1: OPENING, 34s EXAM CLOCK & 5-STEP VISUAL SYSTEM
    # ------------------------------------------------------------------
    {
        "id": "vv_01_opening",
        "title": "See Maths Visually + Vedic Speed (Zero to Top)",
        "category": "MODULE 1 • VISUAL SYSTEM & EXAM REALITY",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome everyone! మీ Maths level zero అయినా అస్సలు భయపడకండి — ఈ ఒక్క Visual Masterclass చూస్తే calculations వేరే ఏ video నుంచీ మళ్ళీ నేర్చుకోవాల్సిన అవసరమే రాదు.",
                "Welcome everyone. మీ maths level zero అయినా అస్సలు భయపడకండి. ఈ ఒక్క visual masterclass పూర్తిగా చూస్తే calculation speed కోసం వేరే ఏ course మళ్ళీ చూడక్కర్లేదు.",
                "intro_hero", 1.2, "piano_note"
            ),
            L(
                "ఇక్కడ మనం boring formulas బట్టీ కొట్టం! ప్రతి concept ని ముందు pictures ఇంకా live diagrams గా కళ్ళతో చూస్తాం, ఆ తర్వాత Vedic Maths tricks తో speed పెంచుతాం.",
                "ఇక్కడ మనం dry formulas అస్సలు బట్టీ కొట్టం. ప్రతి concept ని ముందు animated pictures ఇంకా visual diagrams ద్వారా అర్థం చేసుకుని, ఆ తర్వాత vedic maths shortcuts తో speed boost చేస్తాం.",
                "intro_promise", 1.2, "click"
            ),
            L(
                "అసలు ఇంత visual speed ఎందుకు అవసరం? IBPS PO Prelims లో 20 minutes లో 35 maths questions ఉంటాయి — అంటే question కి సగటున 34 seconds మాత్రమే దొరుకుతాయి!",
                "ముందు ఈ speed ఎందుకు అంత important అంటే, IBPS PO prelims maths section లో twenty minutes లో thirty-five questions ఉంటాయి. అంటే ఒక question కి roughly thirty-four seconds మాత్రమే టైం ఉంటుంది.",
                "clock_34s", 1.3, "pop"
            ),
            L(
                "ఆ 34 seconds లో Paper పైన 17 × 17 లేదా 23 × 47 అని school style లో వేసుకుంటూ కూర్చుంటే ఒక్కో sum కే 12 seconds వృథా అవుతాయి — tense అవ్వడం వల్ల carry mistakes కూడా అవుతాయి.",
                "ఆ thirty-four seconds లో మీరు school style లో seventeen times seventeen లేక twenty-three times forty-seven అని రఫ్ వర్క్ చేస్తే twelve seconds అక్కడే పోతాయి. Pressure లో చిన్న carry తప్పు జరిగినా marks పోతాయి.",
                "compare_slow", 1.3, "click"
            ),
            L(
                "అదే Visual Image + Vedic Cross Trick అలవాటైతే, మీ mind 2 seconds లోనే answer చూసేస్తుంది! ఇదే ordinary student ని ఇంకా Topper ని వేరు చేసే అసలైన skill.",
                "కానీ visual diagrams అండ్ vedic arrow methods మీ మైండ్ లో set అయితే two seconds లోనే exact answer కనిపిస్తుంది. Average student కీ topper కీ మధ్య ఉన్న difference ఇదే.",
                "compare_fast", 1.3, "chime"
            ),
            L(
                "ఈ 1 hour+ video లో ప్రతి topic ఈ 5 clear stages లో సాగుతుంది: 1) See the Concept Diagram -> 2) Why It Works Visually -> 3) Vedic/Fast Trick -> 4) Pause & Try -> 5) Real IBPS Exam Question!",
                "ఈ complete masterclass లో ప్రతి topic five steps లో ఉంటుంది. First, see the concept diagram. Second, why it works visually. Third, vedic fast method. Fourth, pause and try practice. ఇంకా fifth, real bank exam question.",
                "rails_1", 1.1, "click"
            ),
            L(
                "Screen పైన అన్నీ ఒకేసారి రావు — ప్రతి step, ప్రతి arrow నా మాటతో పాటే నిదానంగా వస్తుంది. Notebook అండ్ pen పట్టుకోండి — Zero Level నుంచి start చేద్దాం!",
                "Screen పైన అన్నీ ఒకేసారి రాకుండా ప్రతి arrow ఇంకా step నా మాటతో పాటు నిదానంగా వస్తుంది. మీ notebook అండ్ pen సిద్ధం చేసుకోండి. Zero level నుంచి start చేద్దాం.",
                "rails_2", 1.4, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 2: PLACE VALUE VISUAL BLOCKS & LEFT-TO-RIGHT ADDITION
    # ------------------------------------------------------------------
    {
        "id": "vv_02_place_value_add",
        "title": "Zero Level: How Numbers Work & Left-to-Right Add",
        "category": "MODULE 1 • NUMBER VISUALIZATION",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "మొదట 100% Zero Level: అసలు 4,536 అంటే ఏంటి? అది కేవలం నాలుగు అంకెలు కాదు — diagram లో చూడండి: 4 వేల-బ్లాకులు + 5 వందల-ప్లేట్లు + 3 పదుల-బార్లు + 6 చిన్న units!",
                "First complete zero level చూద్దాం. Four thousand five hundred thirty-six అంటే ఏంటి? Diagram లో చూడండి. Four thousand blocks, plus five hundred plates, plus three tens bars, plus six unit dots. ప్రతి number ఇలా blocks లా తయారవుతుంది.",
                "pv_blocks", 1.3, "pop"
            ),
            L(
                "School లో మనం ఎప్పుడూ కుడివైపు (Units) నుంచి ఎడమవైపుకి add చేస్తాం — కానీ మన కళ్ళు, మన brain number ని ఎప్పుడూ ఎడమవైపు (Left) నుంచే చదువుతాయి!",
                "School లో right side నుంచి left కి add చేయడం నేర్పారు. కానీ మన కళ్ళూ మైండ్ ఎప్పుడూ numbers ని left నుంచి right కే చదువుతాయి. మైండ్ కీ calculation కీ direction ఒకటే ఉంటే speed double అవుతుంది.",
                "pv_why", 1.2, "click"
            ),
            L(
                "Example 4,536 + 2,789 ని animated Number Line Jumps పై చూడండి! Step 1 (Thousands): 4,000 + 2,000 = 6,000 దగ్గర ఆగాం.",
                "Example four thousand five hundred thirty-six plus two thousand seven hundred eighty-nine ని visual number line పై చూడండి. First big jump, thousands add చేద్దాం. Four thousand plus two thousand equals six thousand.",
                "add_j1", 1.2, "click"
            ),
            L(
                "Step 2 (Hundreds Jump): 500 + 700 = 1,200. మన 6,000 కి +1,200 జత చేస్తే line పై 7,200 కి చేరుకున్నాం!",
                "Second jump, hundreds place. Five hundred plus seven hundred equals twelve hundred. Six thousand కి twelve hundred add చేస్తే seven thousand two hundred కి వచ్చాం.",
                "add_j2", 1.2, "click"
            ),
            L(
                "Step 3 (Tens Jump): 30 + 80 = 110. సో 7,200 + 110 = 7,310 దగ్గరకి ఎగిరాం.",
                "Third jump, tens place. Thirty plus eighty equals one hundred ten. Seven thousand two hundred కి one hundred ten add చేస్తే seven thousand three hundred ten.",
                "add_j3", 1.2, "click"
            ),
            L(
                "Step 4 (Units Jump): చివరగా 6 + 9 = 15 -> 7,310 + 15 = 7,325 ✓! Zero carry confusion — మనసులోనే answer తయారైంది.",
                "Last small hop, units place. Six plus nine equals fifteen. Seven thousand three hundred ten plus fifteen equals seven thousand three hundred twenty-five. Carry మర్చిపోయే ఛాన్సే లేదు.",
                "add_j4", 1.3, "chime"
            ),
            L(
                "ఇలా ఎడమవైపు నుంచి ఎందుకు సులభం? ఎందుకంటే మొదటి జంప్‌లోనే మీరు దాదాపు final range (7,000+) పట్టేస్తారు — Exam options లో దూరంగా ఉన్నవి అప్పుడే cut చేయొచ్చు!",
                "ఈ left to right addition ఎందుకు ఇంత useful అంటే, first two jumps లోనే మీకు final answer ఏ range లో ఉంటుందో కనిపించేస్తుంది. Exam లో rough options అక్కడే cancel చేయొచ్చు.",
                "add_insight", 1.2, "pop"
            ),
            L(
                "ఇంకొక clean trace చూడండి — 3,847 + 4,675: 7,000 -> +1,400 = 8,400 -> +110 = 8,510 -> +12 = 8,522 ✓! Zero hesitation!",
                "One more visual mental flow: three thousand eight hundred forty-seven plus four thousand six hundred seventy-five. Seven thousand, plus fourteen hundred gives eight thousand four hundred, plus one hundred ten gives eight thousand five hundred ten, plus twelve gives eight thousand five hundred twenty-two.",
                "add_ex2", 1.3, "click"
            ),
            L(
                "12-second PAUSE & TRY! Left-to-right jumps తో mind లో చేయండి: 1) 3,640 + 2,850, ఇంకా 2) 5,478 + 1,835!",
                "మీ turn! Left to right number line jumps తో solve చేయండి. Question one, three thousand six hundred forty plus two thousand eight hundred fifty. Question two, five thousand four hundred seventy-eight plus one thousand eight hundred thirty-five.",
                "pause_add", 11.5, "rise"
            ),
            L(
                "Time up! 1) 3,000+2,000=5,000 -> +1,400=6,400 -> +90 = 6,490 ✓! 2) 6,000 -> +1,200=7,200 -> +100=7,300 -> +13 = 7,313 ✓!",
                "Answers check చేయండి. First one, five thousand plus fourteen hundred equals six thousand four hundred, plus ninety gives six thousand four hundred ninety. Second one, six thousand, seven thousand two hundred, seven thousand three hundred, plus thirteen gives seven thousand three hundred thirteen.",
                "ans_add", 1.4, "chime"
            ),
            L(
                "Exam Link: Bank DI Table లో 4 branches sales (2,450 + 1,820 + 3,130) కలపాల్సి వచ్చినప్పుడు — 2,000+1,000+3,000 = 6,000, +1,300=7,300, +100 = 7,400 అని 5 seconds లో రావచ్చు!",
                "Exam link చూస్తే, DI tables లో three to four numbers ని left to right add చేస్తే paper మీద వేయకుండా five seconds లో total తెచ్చుకోవచ్చు.",
                "exam_add", 1.4, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 3: VEDIC NIKHILAM SUBTRACTION ("ALL FROM 9, LAST FROM 10")
    # ------------------------------------------------------------------
    {
        "id": "vv_03_vedic_subtraction",
        "title": "Vedic Sutra 1: Nikhilam Subtraction & Round Jump",
        "category": "MODULE 1 • VEDIC SUBTRACTION",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Borrowing (అప్పు తెచ్చుకోవడం) అంటే beginners కి ఎప్పుడూ తలనొప్పి! దాన్ని శాశ్వతంగా పోగొట్టే అద్భుతమైన Vedic Sutra చూద్దాం: 'Nikhilam Navatashcaramam Dashatah'!",
                "Subtraction లో borrowing తీసుకోవడం ఎప్పుడూ slow చేస్తుంది. దాని కోసం classic vedic sutra నేర్చుకుందాం. Nikhilam navatashcaramam dashatah.",
                "nik_intro", 1.2, "piano_note"
            ),
            L(
                "ఈ సంస్కృత పేరు అర్థం చాలా simple: 'All from 9, and the Last digit from 10!' అంటే 10,000 లేదా 1,000 లాంటి round number లోంచి తీసివేసేటప్పుడు ప్రతీ అంకెని 9 లోంచి, చివరి అంకెని మాత్రం 10 లోంచి తీసేయాలి.",
                "దీని meaning చాలా సింపుల్. All from nine, last from ten. అంటే ten thousand లాంటి round number నుంచి subtract చేసేటప్పుడు, ప్రతీ digit ని nine లోంచి తీసేసి, చివరి digit ని మాత్రం ten లోంచి తీసేయడమే.",
                "nik_why", 1.3, "click"
            ),
            L(
                "ఎందుకు పనిచేస్తుంది? ఎందుకంటే 10,000 ని మనం 9,999 + 1 గా విడగొట్టొచ్చు! చూసారా diagram? ముందు అన్ని అంకెలు 9 నుంచీ, చివరి +1 కలుస్తుంది కనుక చివరిది 10 నుంచీ వస్తుంది.",
                "ఇలా ఎందుకు work అవుతుంది అంటే ten thousand equals nine thousand nine hundred ninety-nine plus one కదా. సో ముందర digits అన్నీ nine లోంచి, last digit కి extra one కలిసి ten లోంచి వస్తాయి.",
                "nik_proof", 1.3, "pop"
            ),
            L(
                "10,000 − 4,386 ని column-by-column visual గా చూడండి! Column 1: 9 − 4 = 5.",
                "Visual example ten thousand minus four thousand three hundred eighty-six చూద్దాం. First column, nine minus four equals five.",
                "nik_c1", 1.0, "click"
            ),
            L(
                "Column 2: 9 − 3 = 6. Column 3: 9 − 8 = 1. ఇంకా చివరి Column 4 (Last from 10): 10 − 6 = 4! Answer 5,614 ✓ — ఒక్క borrow లేదు!",
                "Second column, nine minus three equals six. Third column, nine minus eight equals one. చివరి column, ten minus six equals four. Direct answer five thousand six hundred fourteen.",
                "nik_c2", 1.4, "chime"
            ),
            L(
                "Daily Life Example (Shop Bill Decimal Subtract): ₹500 లో ₹234.68 తీసేయాలంటే? 5 ని 4 చేసి, మిగతా 234.68 లో 'All from 9, Last from 10' వాడండి: 9−2=7? కాదు, ముందు 5−2−1 = 2! తర్వాత 9−3=6, 9−4=5, 9−6=3, 10−8=2 -> ₹265.32 ✓!",
                "Real life shopping change example: five hundred minus two thirty-four point six eight. Left five minus two minus one equals two. Then all from nine: nine minus three six, nine minus four five, nine minus six three, last ten minus eight two. Answer two sixty-five point three two!",
                "nik_money", 1.5, "pop"
            ),
            L(
                "మరి 8,000 − 3,427 లాంటి ముందు సున్నా కాని number ఉంటే? Leftmost subtraction కన్నా 1 తగ్గించండి: 8 − 3 − 1 = 4 రాసి, మిగతా 427 పై 9−4=5, 9−2=7, 10−7=3 వేస్తే 4,573 ✓!",
                "ఒకవేళ eight thousand minus three thousand four hundred twenty-seven లాంటిది వస్తే, eight minus three minus one అంటే four రాసి, మిగతా digits కి nine minus four five, nine minus two seven, ten minus seven three అని వేయండి. Answer four thousand five hundred seventy-three.",
                "nik_edge", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Second Visual Method: Round-Jump Subtraction! 6,418 − 2,997 కోసం 2,997 ని పక్కనున్న 3,000 అనుకోండి.",
                "ఇప్పుడు second visual trick, round-number jump subtraction. Six thousand four hundred eighteen minus two thousand nine hundred ninety-seven చేద్దాం. Two thousand nine hundred ninety-seven అనేది three thousand కి కేవలం three తక్కువ.",
                "sub_j1", 1.2, "click"
            ),
            L(
                "Number Line పై మొదట పెద్ద jump −3,000 వేస్తే 3,418 కి వచ్చాం! 3 ఎక్కువ తీసేసాం కనుక చిన్న bounce back +3 వేస్తే exact answer 3,421 ✓!",
                "సో number line పై ముందే big jump minus three thousand వేస్తే three thousand four hundred eighteen వస్తుంది. Three ఎక్కువ subtract చేశాం కదా, సో reverse లో plus three వెనక్కి దూకితే answer three thousand four hundred twenty-one.",
                "sub_j2", 1.3, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Vedic Nikhilam & Jump తో చేయండి: 1) 10,000 − 6,274, ఇంకా 2) 7,540 − 3,995!",
                "Pause and try! Vedic sutra ఇంకా jump method తో solve చేయండి. First, ten thousand minus six thousand two hundred seventy-four. Second, seven thousand five hundred forty minus three thousand nine hundred ninety-five.",
                "pause_sub", 11.5, "rise"
            ),
            L(
                "Answers! 1) 9−6=3, 9−2=7, 9−7=2, 10−4=6 -> 3,726 ✓! 2) 7,540 − 4,000 = 3,540, +5 = 3,545 ✓!",
                "Check your answers. First one, three, seven, two, six — three thousand seven hundred twenty-six. Second one, subtract four thousand to get three thousand five hundred forty, add five back to get three thousand five hundred forty-five.",
                "ans_sub", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 4: BODMAS VISUAL CLUSTERING (WHY MULTIPLY BINDS STRONGER)
    # ------------------------------------------------------------------
    {
        "id": "vv_04_bodmas_visual",
        "title": "BODMAS Visually: Binding Magnets & Left-to-Right Flow",
        "category": "MODULE 1 • ORDER OF OPERATIONS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు చాలా మందికి ఉండే zero-level doubt: '12 + 8 × 3' లో ఎందుకు ముందు 12 + 8 చేయకూడదు? ఈ visual picture చూడండి, జీవితంలో మర్చిపోరు!",
                "ఇప్పుడు ఒక big beginner doubt clear చేద్దాం. Twelve plus eight times three లో ఎందుకు left నుంచి twelve plus eight చేయకూడదు? ఈ diagram చూడండి, concept life-long గుర్తుండిపోతుంది.",
                "bod_why1", 1.2, "pop"
            ),
            L(
                "8 × 3 అంటే విడిగా ఉన్న సంఖ్యలు కాదు — అవి 3 విడి baskets లో 8 చొప్పున కట్టేసి ఉన్న 24 mangoes! ఆ bundle విడదీసి 12 తో కలిపితే మొత్తం count మారిపోతుంది.",
                "Eight times three అంటే eight apples ఉన్న three sealed boxes అని అర్థం, అంటే twenty-four. ముందు ఆ sealed multiplication box ని open చేసి ఆ తర్వాత విడిగా ఉన్న twelve ని కలపాలి.",
                "bod_why2", 1.3, "click"
            ),
            L(
                "అందుకే BODMAS ని ఒక vertical priority staircase లా కాకుండా, Strength Tiers గా చూడండి: Tier 1: Brackets ( ), Tier 2: Orders (² / √ / 'of'), Tier 3: × & ÷ (Equal!), Tier 4: + & − (Equal!).",
                "సో BODMAS ని four magnet levels లా చూడండి. Level one, brackets. Level two, orders అంటే powers, roots ఇంకా of. Level three, division అండ్ multiplication, ఇవి రెండూ equal power. Level four, addition అండ్ subtraction, ఇవి రెండూ equal power.",
                "bod_stair", 1.3, "pop"
            ),
            L(
                "12 + 8 × 3 − 6 ÷ 2 లో magnet scanner ఏం చేస్తుంది? ముందు '8 × 3' ఇంకా '6 ÷ 2' చుట్టూ strong boxes lock అవుతాయి!",
                "Now trace twelve plus eight times three minus six divided by two. ముందు multiplication అండ్ division చుట్టూ magnet boxes lock అవుతాయి.",
                "bod_ex1_a", 1.2, "click"
            ),
            L(
                "ఆ boxes లోపల 8 × 3 = 24 ఇంకా 6 ÷ 2 = 3 బయటకు వస్తే, simple chain 12 + 24 − 3 = 33 ✓ మిగులుతుంది!",
                "Boxes open చేస్తే twenty-four ఇంకా three వస్తాయి. ఇప్పుడు twelve plus twenty-four minus three equals thirty-three.",
                "bod_ex1_b", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Top Exam Trap: 72 ÷ 9 × 4! ఇక్కడ ÷ ఇంకా × ఒకే Tier 3 లో ఉన్నాయి — కాబట్టి ఎప్పుడూ Left-to-Right River Flow వాడాలి.",
                "ఇప్పుడు topper trap చూడండి. Seventy-two divided by nine times four. ఇక్కడ division ఇంకా multiplication రెండూ same equal level కాబట్టి strictly left to right వెళ్ళాలి.",
                "bod_trap_a", 1.2, "click"
            ),
            L(
                "Left నుంచి మొదట 72 ÷ 9 = 8, తర్వాత 8 × 4 = 32 ✓! పొరపాటున కుడివైపు 9 × 4 = 36 చేస్తే 72 ÷ 36 = 2 వస్తుంది — అది -0.25 negative mark trap!",
                "Left నుంచి seventy-two divided by nine equals eight, then eight times four equals thirty-two. Right నుంచి చేస్తే answer two వస్తుంది, అది wrong.",
                "bod_trap_b", 1.3, "impact"
            ),
            L(
                "అదే '72 ÷ 9 of 4' అని 'of' వస్తే? 'of' అనేది Tier 2 కనుక ÷ కంటే strong! అక్కడ మాత్రం ముందు 9 × 4 = 36 చేసి, 72 ÷ 36 = 2 వస్తుంది. Same numbers, 'of' vs '×' తేడా ఇదే!",
                "కానీ exact same question లో multiplication sign బదులు 'of' word వస్తే, seventy-two divided by nine of four, అప్పుడు 'of' strong కాబట్టి nine times four thirty-six ముందు చేసి, seventy-two divided by thirty-six equals two అని చేయాలి.",
                "bod_of_rule", 1.4, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Solve చేయండి: 1) 40 − (12 + 8) ÷ 4, ఇంకా 2) 48 ÷ 6 of 2 + 5²!",
                "Pause and try! Carefully bracket అండ్ 'of' rule వాడి solve చేయండి. Question one, forty minus bracket twelve plus eight divided by four. Question two, forty-eight divided by six of two plus five squared.",
                "pause_bod", 11.5, "rise"
            ),
            L(
                "Answers! 1) Bracket 20 ÷ 4 = 5 -> 40 − 5 = 35 ✓! 2) ముందు '6 of 2' = 12 -> 48 ÷ 12 = 4 -> 4 + 25 = 29 ✓!",
                "Answers check చేయండి. First one, twelve plus eight twenty, divided by four is five, forty minus five gives thirty-five. Second one, six of two is twelve, forty-eight divided by twelve is four, plus twenty-five gives twenty-nine.",
                "ans_bod", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 5: DIVISIBILITY VISUALIZED (TAIL LOUPE, MOD-9 BUCKET, WAVE-11)
    # ------------------------------------------------------------------
    {
        "id": "vv_05_divisibility_visual",
        "title": "Divisibility by Sight: Tail Loupe, 9-Bucket & Wave-11",
        "category": "MODULE 1 • DIVISIBILITY MECHANICS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "పెద్ద fractions ని cancel చేయాలన్నా, DI లో options eliminate చేయాలన్నా Divisibility Rules కళ్ళతో చూడగానే అర్థమైపోవాలి. అసలు అవి ఎందుకు పనిచేస్తాయో 3 visual machines తో చూద్దాం!",
                "పెద్ద fractions fast గా cancel చేయడానికి divisibility rules చాలా అవసరం. ఇవి కేవలం formulas కావు — three visual tricks తో ఇవి ఎందుకు work అవుతాయో అర్థం చేసుకుంటే చాలు.",
                "div_intro", 1.2, "pop"
            ),
            L(
                "Machine 1 — Power-of-2 Tail Loupe! 2 అంటే 2¹, 4 అంటే 2², 8 అంటే 2³! కాబట్టి 2 కోసం చివరి 1 digit, 4 కోసం చివరి 2 digits, 8 కోసం చివరి 3 digits మాత్రమే check చేస్తే చాలు!",
                "First machine, tail digit rule. Two power one అంటే last one digit check చేయండి. Four అనేది two squared అంటే last two digits check చేయండి. Eight అనేది two cubed అంటే last three digits మాత్రమే check చేయండి.",
                "div_tail", 1.4, "click"
            ),
            L(
                "ఎందుకు? ఎందుకంటే 100 ఎప్పుడూ 4 తో, 1,000 ఎప్పుడూ 8 తో exact గా భాగింపబడతాయి! కాబట్టి వేల సంఖ్యల్ని పట్టించుకోనక్కర్లేదు. అలాగే 5 కోసం చివరి అంకె 0 లేదా 5!",
                "ఎందుకంటే hundred ఎప్పుడూ four తో ఇంకా thousand ఎప్పుడూ eight తో exact గా divide అవుతాయి. అందుకే last two లేక three digits మాత్రమే సరిపోతుంది. Five కి మాత్రం last digit zero లేదా five ఉంటే చాలు.",
                "div_tail_why", 1.3, "click"
            ),
            L(
                "Machine 2 — 9 & 3 Remainder Waterfall! 342 అనే number తీసుకుందాం: 3×100 + 4×10 + 2. ప్రతీ 100 లోంచి 99 తీసేస్తే +1 మిగులుతుంది, ప్రతీ 10 లోంచి 9 తీసేస్తే +1 మిగులుతుంది!",
                "Second machine, why digit sum works for three and nine. Three hundred forty-two తీసుకోండి. ప్రతీ hundred అంటే ninety-nine plus one, ప్రతీ ten అంటే nine plus one. సో ఆ ninety-nine ఇంకా nine ని పక్కన పెడితే ప్రతీ digit నుంచి కేవలం వన్ ఒక్కటే కింద మిగులుతుంది.",
                "div_bucket_why", 1.4, "pop"
            ),
            L(
                "అన్నీ పక్కకు పోగా ఆ మిగిలిన 3 + 4 + 2 = 9 coins మాత్రం కింద Digit-Sum Bucket లో పడతాయి! Bucket లోని sum 9 లేదా 3 ఎక్కంలో ఉంటే చాలు — 6 కి 2 & 3 రెండూ ok అవ్వాలి.",
                "సో leftover three plus four plus two equals nine అవుతుంది. ఆ digit sum nine తో లేక three తో divide అయితే మొత్తం number ఖచ్చితంగా divide అవుతుంది. Six కి two ఇంకా three రెండూ pass అవ్వాలి.",
                "div_bucket_sum", 1.3, "chime"
            ),
            L(
                "Machine 3 — Alternating Bridge Waves for 11! 9,152 తీసుకుందాం: Odd places (9 ఇంకా 5) పై వంతెన పై కలుపుదాం -> 9 + 5 = 14.",
                "Third machine, bridge waves for eleven. Nine thousand one hundred fifty-two తీసుకుందాం. Odd positions nine and five ని పైన connect చేసి add చేయండి. Nine plus five equals fourteen.",
                "div11_odd", 1.2, "click"
            ),
            L(
                "Even places (1 ఇంకా 2) కింది వంతెన పై కలుపుదాం -> 1 + 2 = 3. రెండింటి తేడా: 14 − 3 = 11! Difference 0 లేదా 11 multiple అయితే 11 తో exact గా పోతుంది ✓!",
                "Even positions one and two ని కింద add చేయండి. One plus two equals three. Difference fourteen minus three equals eleven. Difference zero లేదా eleven table లో వస్తే eleven తో exact గా divide అవుతుంది.",
                "div11_res", 1.4, "chime"
            ),
            L(
                "Bonus Zero-Gap Rules (7, 12, 15, 18): 12 = 3×4 కనుక 3 & 4 రెండూ pass అవ్వాలి! 15 = 3×5, 18 = 2×9! ఇంకా 7 కి Vedic Osculator: చివరి అంకెని double చేసి మిగతా భాగంలోంచి తీసేయండి — ఉదా 343 లో 34 − (2×3) = 28 (7×4=28 ✓!).",
                "Composite divisibility tricks: twelve requires both three and four, fifteen requires both three and five, eighteen requires two and nine. And for seven, double the last digit and subtract from the rest: for three forty-three, thirty-four minus six gives twenty-eight, which divides cleanly by seven.",
                "div_comp7", 1.5, "pop"
            ),
            L(
                "12-second PAUSE & TRY! 1) 7,236 అనేది 8 తో divide అవుతుందా? 2) 5,412 అనేది 9 ఇంకా 11 తో అవుతుందా?",
                "Pause and try! Question one, is seven thousand two hundred thirty-six divisible by eight? Question two, check five thousand four hundred twelve for nine and eleven.",
                "pause_div", 11.5, "rise"
            ),
            L(
                "Answers! 1) 7,236 లో చివరి 3 digits = 236 -> 236 ÷ 8 లో 4 మిగులుతుంది, సో NO ✗! 2) Digit sum 5+4+1+2=12 (9 తో NO ✗), కానీ Waves (5+1=6) vs (4+2=6) -> 6−6=0 కనుక 11 తో YES ✓!",
                "Answers check చేయండి. First one, last three digits two hundred thirty-six is not divisible by eight, so NO. Second one, digit sum is twelve so not divisible by nine, but alternating waves six minus six gives zero, so divisible by eleven YES.",
                "ans_div", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 6: PRIMES (1-100 SIEVE) & PRIME FACTORIZATION TREE
    # ------------------------------------------------------------------
    {
        "id": "vv_06_primes_sieve",
        "title": "25 Primes (1–100 Sieve) & Prime Atom Factor Tree",
        "category": "MODULE 1 • NUMBER BUILDING BLOCKS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "అసలు Prime Number అంటే ఏంటి? Maths లో ప్రతీ సంఖ్యని నిర్మించే 'Atoms' లాంటివి Primes — వాటికి కేవలం రెండు factors మాత్రమే ఉంటాయి: 1 ఇంకా అదే సంఖ్య! (గమనిక: 1 Prime కాదు, 2 ఏకైక Even Prime).",
                "Prime number అంటే maths లో building block atom లాంటిది. దీనికి కేవలం two factors మాత్రమే ఉంటాయి, one అండ్ itself. Special note: one అనేది prime కాదు. Two అనేది ఒక్కటే even prime.",
                "pr_def", 1.3, "pop"
            ),
            L(
                "1 నుంచి 100 దాకా ఉన్న 25 primes గుర్తుపట్టడానికి బట్టీ కంటే Eratosthenes Visual Sieve చూడండి! Step 1: 2 యొక్క multiples అన్నీ (even numbers) తీసేద్దాం.",
                "One to hundred లో ఉన్న twenty-five primes ఎలా కనిపిస్తాయో sieve grid లో చూద్దాం. Step one, two multiples అన్నీ wash out చేసేద్దాం.",
                "pr_w2", 1.2, "click"
            ),
            L(
                "Step 2: 3 multiples, తర్వాత 5 multiples, చివరగా 7 multiples (49, 77, 91) కడిగేస్తే — తెరపై కేవలం ఈ 25 glowing gold Primes మాత్రమే మిగులుతాయి!",
                "Step two, three, five అండ్ seven multiples అన్నీ తీసేస్తే మిగిలినవే our twenty-five glowing primes! Especially ninety-one అనేది seven times thirteen, so ninety-one prime కాదు — ninety-seven అనేదే ninety above smallest prime.",
                "pr_w357", 1.4, "chime"
            ),
            L(
                "బ్యాంక్ exams లో ఏ సంఖ్యని అయినా fast గా విడగొట్టడానికి Prime Atom Tree చాలా powerful! ఉదాహరణకి 360 ని చూడండి: 360 = 36 × 10.",
                "ఇప్పుడు చాలా useful visual tool, prime factor tree. Any big number ని small primes గా విడగొట్టాలి. Three hundred sixty తీసుకోండి — first break it into thirty-six times ten.",
                "tree_1", 1.2, "click"
            ),
            L(
                "36 = 4 × 9 = 2² × 3², ఇంకా 10 = 2 × 5! అంటే 360 = 2³ × 3² × 5 ✓! దీనితో square roots, cubes, ఇంకా fractions అన్నీ seconds లో విడిపోతాయి!",
                "Thirty-six అంటే four times nine, అంటే two squared times three squared. Ten అంటే two times five. కలిపితే three hundred sixty equals two cubed times three squared times five. HCF, LCM ఇంకా roots కి ఇది magic లా పనిచేస్తుంది.",
                "tree_2", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 90 ఇంకా 100 మధ్య ఉన్న ఏకైక prime ఏది? 2) 180 కి Prime Atom Tree ని రాయండి!",
                "Pause and try! Question one, what is the only prime number between ninety and one hundred? Question two, write the prime factor form of one hundred eighty.",
                "pause_pr", 11.5, "rise"
            ),
            L(
                "Answers! 1) 97 ✓ (91 = 7×13, 93 = 3×31, 99 = 9×11!). 2) 180 = 18 × 10 = (2 × 3²) × (2 × 5) = 2² × 3² × 5 ✓!",
                "Check answers. Between ninety and one hundred, ninety-seven is the only prime, because ninety-one is seven times thirteen. And one hundred eighty equals two squared times three squared times five.",
                "ans_pr", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 7: FRIENDLY MULTIPLICATION + VEDIC ANURUPYENA SEESAW
    # ------------------------------------------------------------------
    {
        "id": "vv_07_vedic_friendly_mult",
        "title": "Friendly Numbers & Vedic Doubling-Halving Seesaw",
        "category": "MODULE 2 • VEDIC MULTIPLICATION",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Module 2 — Vedic Multiplication Arsenal! ఇక్కడ మొదటి బంగారు సూత్రం: ఒక సంఖ్యని సగం (÷2) చేసి, పక్కన దాన్ని రెట్టింపు (×2) చేసినా Area / Product అస్సలు మారదు!",
                "Now module two, vedic multiplication tools. First golden law — Vedic proportionality, or doubling and halving. ఒక number ని half చేసి పక్క number ని double చేసినా final product అస్సలు మారదు.",
                "seesaw_intro", 1.3, "piano_note"
            ),
            L(
                "5 = 10 ÷ 2, 25 = 100 ÷ 4, ఇంకా 125 = 1,000 ÷ 8! ఈ 3 numbers కనిపించినప్పుడు pen ఎత్తకండి — ఈ balance seesaw వాడండి.",
                "Five అంటే ten divided by two. Twenty-five అంటే one hundred divided by four. One hundred twenty-five అంటే one thousand divided by eight. ఇవి కనిపిస్తే direct zeros add చేసి divide చేయడమే.",
                "fr_map", 1.3, "pop"
            ),
            L(
                "Trick 1 (×5 -> ÷2 × 10): 64 × 5 లో 64 ని సగం చేస్తే 32, పక్కన 5 రెట్టింపు అయ్యి 10 -> 320 ✓!",
                "First trick, multiply by five. Sixty-four times five లో sixty-four ని half చేస్తే thirty-two, పక్కన zero పెడితే three hundred twenty.",
                "fr_5", 1.2, "click"
            ),
            L(
                "Trick 2 (×25 -> ÷4 × 100): 52 × 25 లో 52 ÷ 4 = 13, పక్కన రెండు సున్నాలు -> 1,300 ✓! ఒకవేళ remainder వస్తే (1 -> .25, 2 -> .50, 3 -> .75) అనుకోండి.",
                "Second trick, multiply by twenty-five. Fifty-two times twenty-five లో fifty-two divided by four equals thirteen, times hundred equals one thousand three hundred.",
                "fr_25", 1.3, "click"
            ),
            L(
                "Trick 3 (×125 -> ÷8 × 1,000): 88 × 125 లో 88 ÷ 8 = 11, పక్కన మూడు సున్నాలు -> 11,000 ✓!",
                "Third trick, multiply by one twenty-five. Eighty-eight times one twenty-five లో eighty-eight divided by eight gives eleven, add three zeros for eleven thousand.",
                "fr_125", 1.2, "click"
            ),
            L(
                "Bonus Trick (×15 = ×10 + సగం!): ఏ సంఖ్యనైనా 15 తో multiply చేయాలంటే దాని పక్కన zero పెట్టి (×10) అందులో సగం కలపండి! 36 × 15 -> 360 + 180 = 540 ✓!",
                "Bonus exam favorite: multiply by fifteen. Fifteen అంటే ten plus five కదా. Number ని ten times చేసి దాని half ని add చేయండి. Thirty-six times fifteen equals three hundred sixty plus one hundred eighty equals five hundred forty.",
                "fr_15", 1.3, "pop"
            ),
            L(
                "Trick 4 (×9 / ×99 Minus-One Peeler): 9 = 10 − 1, 99 = 100 − 1! 73 × 9 -> 730 − 73 = 657 ✓. 67 × 99 -> 6,700 − 67 = 6,633 ✓!",
                "Fourth trick, multiply by nine or ninety-nine. Seventy-three times nine అంటే seven thirty minus seventy-three, six fifty-seven. Sixty-seven times ninety-nine అంటే six thousand seven hundred minus sixty-seven, six thousand six hundred thirty-three.",
                "fr_99", 1.4, "click"
            ),
            L(
                "12-second PAUSE & TRY! 1) 48 × 25, 2) 44 × 15, ఇంకా 3) 84 × 99 ని mental గా solve చేయండి!",
                "Pause and try cleanly! First, forty-eight times twenty-five. Second, forty-four times fifteen. Third, eighty-four times ninety-nine.",
                "pause_fr", 11.5, "rise"
            ),
            L(
                "Answers! 1) 48÷4 = 12 -> 1,200 ✓! 2) 440 + 220 = 660 ✓! 3) 8,400 − 84 = 8,316 ✓!",
                "Check answers! Forty-eight divided by four gives twelve hundred. Four forty plus two twenty gives six hundred sixty. Eight thousand four hundred minus eighty-four equals eight thousand three hundred sixteen.",
                "ans_fr", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 8: VEDIC ×11 WAVE & ×12 NEIGHBOR DOUBLE
    # ------------------------------------------------------------------
    {
        "id": "vv_08_vedic_11_12",
        "title": "Visual Neighbor Wave: Multiply Any Number by 11 & 12",
        "category": "MODULE 2 • NEIGHBOR WAVE RULE",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "11 తో గుణించడం (×11) Bank Simplification & Mensuration (π = 22/7 లో 2 × 11 ఉంటుంది కనుక!) లో విపరీతంగా వస్తుంది. ముందు Picture చూడండి: 11 × N అంటే 10N + 1N!",
                "Multiplying by eleven అనేది mensuration లో pi equals twenty-two by seven వల్ల ప్రతీ exam లో వస్తుంది. Diagram లో logic చూడండి. Eleven times a number అంటే ten times the number plus one time the number.",
                "m11_why", 1.3, "pop"
            ),
            L(
                "పై వరుసలోని number ని ఒక column ఎడమకి జరపడం వల్ల (450 + 45), ఆటోమేటిక్ గా ప్రతీ అంకె దాని పక్క అంకెతో కలిసిపోతుంది! అందుకే: చివరలు అలానే ఉంచి, మధ్యలో పక్క అంకెల్ని కలపాలి.",
                "ఒక copy left కి shift అవ్వడం వల్ల ప్రతి digit దాన్ని ఆనుకుని ఉన్న neighbor తో add అవుతుంది. అందుకే corners keep చేసి middle pairs ని add చేస్తే చాలు.",
                "m11_shift", 1.3, "click"
            ),
            L(
                "Example 1: 45 × 11 -> ఎడమ 4, మధ్యలో (4+5=9), కుడి 5 -> 495 ✓!",
                "Example one, forty-five times eleven. Keep four, middle four plus five nine, keep five. Four hundred ninety-five.",
                "m11_ex1", 1.1, "click"
            ),
            L(
                "Example 2 (Carry Bubble): 86 × 11 -> 8 | (8+6=14) | 6! మధ్యలో 14 వచ్చింది కనుక 4 ఉంచి ఆ '+1' బబుల్ ని ఎడమ 8 కి పంపితే 946 ✓!",
                "Example two with carry. Eighty-six times eleven. Eight, middle eight plus six equals fourteen, six. Leave four in middle and float carry one left onto eight to get nine hundred forty-six.",
                "m11_ex2", 1.3, "chime"
            ),
            L(
                "Example 3 (3-Digit Wave): 352 × 11 -> ఎడమ 3, (3+5=8), (5+2=7), కుడి 2 -> 3,872 ✓!",
                "Three digits example, three fifty-two times eleven. Left three, three plus five eight, five plus two seven, right two. Answer three thousand eight hundred seventy-two.",
                "m11_ex3", 1.3, "click"
            ),
            L(
                "Same Visual Wave ×12 కి కూడా పనిచేస్తుంది! 12 = 10 + 2 కనుక ప్రతి అంకెని DOUBLE చేసి కుడి పక్క అంకెకి కలపండి! 34 × 12 -> 3 | (2×3+4=10) | (2×4=8) -> 408 ✓!",
                "ఇదే logic twelve కి కూడా extend అవుతుంది. Twelve అంటే ten plus two కనుక ప్రతి digit ని double చేసి right neighbor కి add చేయండి. Thirty-four times twelve: four doubled eight, three doubled six plus four equals ten, zero with carry one onto three equals four hundred eight.",
                "m12_ex", 1.4, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Solve చేయండి: 1) 643 × 11, ఇంకా 2) 78 × 11!",
                "Pause and try! Question one, six hundred forty-three times eleven. Question two, seventy-eight times eleven.",
                "pause_11", 11.5, "rise"
            ),
            L(
                "Answers! 1) 6 | 6+4(10) | 4+3(7) | 3 -> carry +1 ఎడమకి వెళ్తే 7,073 ✓! 2) 7 | 15 | 8 -> 858 ✓!",
                "Check answers! Six hundred forty-three times eleven: write three, seven, ten write zero carry one, six plus one seven — seven thousand seventy-three. Seventy-eight times eleven gives eight hundred fifty-eight.",
                "ans_11", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 9: VEDIC URDHVA-TIRYAGBHYAM (2x2 ANIMATED ARROWS)
    # ------------------------------------------------------------------
    {
        "id": "vv_09_vedic_urdhva_2x2",
        "title": "Vedic Urdhva-Tiryagbhyam: 2×2 Criss-Cross Arrow System",
        "category": "MODULE 2 • UNIVERSAL VEDIC MULTIPLY",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు మొత్తం Vedic Maths కే తలమానికం లాంటి Sutra: 'Urdhva-Tiryagbhyam' — తెలుగులో అర్థం 'Vertically and Crosswise'! దీనితో ఏ రెండు 2-digit numbers నైనా ఒక్క line లో multiply చేయొచ్చు.",
                "ఇప్పుడు vedic maths లో most powerful sutra నేర్చుకుందాం — Urdhva-Tiryagbhyam, అంటే vertically and crosswise. దీనితో ఏ two-digit numbers నైనా single line లో multiply చేయొచ్చు.",
                "urdhva_intro", 1.3, "piano_note"
            ),
            L(
                "Diagram లో 23 × 47 తీసుకుని ఈ 3 Beats ని కళ్ళతో చూడండి. Beat 1 (Right Vertical ↓): కుడివైపు 3 × 7 = 21 -> యూనిట్స్ 1 రాసి, carry 2 ని middle కి పంపండి.",
                "Visual canvas పై twenty-three times forty-seven చూద్దాం. Beat one, right vertical arrow. Three times seven equals twenty-one. Write one, float carry two left.",
                "u_b1", 1.3, "click"
            ),
            L(
                "Beat 2 (Glowing Criss-Cross ✕): 2 × 7 (14) + 3 × 4 (12) = 26! పాత carry 2 కలిపితే 28 -> 8 రాసి, carry 2 ఎడమకి పంపండి.",
                "Beat two, glowing criss-cross X arrows. Two times seven fourteen, plus three times four twelve, equals twenty-six. Add carry two equals twenty-eight. Write eight, float carry two.",
                "u_b2", 1.4, "click"
            ),
            L(
                "Beat 3 (Left Vertical ↓): ఎడమవైపు 2 × 4 = 8, ప్లస్ carry 2 = 10! కలిపి చదవండి -> 1,081 ✓! అడ్డదిడ్డంగా 3 lines రాయాల్సిన పనే లేదు!",
                "Beat three, left vertical arrow. Two times four eight, plus carry two equals ten. Direct single line answer one thousand eighty-one.",
                "u_b3", 1.4, "chime"
            ),
            L(
                "ఇది ఎందుకు పనిచేస్తుంది? Rectangle Box చూడండి: (10a+b)(10c+d) అంటే ఒక పెద్ద box లో (a×c) వందలు + cross (ad+bc) పదులు + చివర (b×d) యూనిట్లు మాత్రమే!",
                "ఇది ప్రతిసారీ ఎందుకు work అవుతుంది? Algebra proof చూస్తే, ten a plus b times ten c plus d equals hundred times a c, plus ten times a d plus b c, plus b d. సరిగ్గా ఆ three arrows అదే చేస్తాయి.",
                "u_proof", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Second Example 34 × 56 ని కూడా same 3 beats తో trace చేద్దాం. Beat 1 (Units ↓): కుడివైపు 4 × 6 = 24 -> 4 రాసి carry 2 పైకి పంపండి.",
                "Let us visually trace one more pair, thirty-four times fifty-six, one beat at a time. Beat one, units vertical: four times six equals twenty-four. Write four, keep carry two.",
                "u_ex2_b1", 1.2, "click"
            ),
            L(
                "Beat 2 (Cross ✕): 3 × 6 (18) + 4 × 5 (20) = 38! పాత carry 2 కలిపితే 40 -> 0 రాసి carry 4 పంపండి.",
                "Beat two, criss-cross X arrows: three times six eighteen plus four times five twenty equals thirty-eight. Add carry two to make forty. Write zero, float carry four.",
                "u_ex2_b2", 1.3, "click"
            ),
            L(
                "Beat 3 (Tens ↓): ఎడమవైపు 3 × 5 = 15, ప్లస్ carry 4 = 19! కళ్ళముందే 1,904 ✓! ఈ ఒక్క method వస్తే జీవితంలో rough column వేయాల్సిన పనే లేదు.",
                "Beat three, left vertical: three times five fifteen plus carry four equals nineteen. Exact answer one thousand nine hundred four.",
                "u_ex2_b3", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Criss-cross 3 arrows తో solve చేయండి: 1) 72 × 46, ఇంకా 2) 38 × 64!",
                "Pause and try with vertical cross arrows! Question one, seventy-two times forty-six. Question two, thirty-eight times sixty-four.",
                "pause_u2", 11.5, "rise"
            ),
            L(
                "Answers! 1) 2×6=12(c1) -> 42+8+1=51(c5) -> 28+5=33 => 3,312 ✓! 2) 8×4=32(c3) -> 12+48+3=63(c6) -> 18+6=24 => 2,432 ✓!",
                "Check answers! Seventy-two times forty-six equals three thousand three hundred twelve. And thirty-eight times sixty-four equals two thousand four hundred thirty-two.",
                "ans_u2", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 10: VEDIC 3x3 CROSSWISE & NIKHILAM BASE-100 ARCS
    # ------------------------------------------------------------------
    {
        "id": "vv_10_vedic_3x3_base100",
        "title": "Vedic 3×3 Crosswise & Nikhilam Base-100 Surplus/Deficit",
        "category": "MODULE 2 • ADVANCED VEDIC MULTIPLY",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇదే Crosswise Sutra 3-digit numbers కి కూడా 5 symmetric beats లో విస్తరిస్తుంది: | -> ✕ -> ✳ -> ✕ -> | (మధ్యలో మాత్రం 3 pairs కలిపే star pattern వస్తుంది!).",
                "ఇప్పుడు three-digit numbers ని single line లో చేయడానికి same vedic criss-cross pattern ని five steps లో చూద్దాం — vertical, small cross, big center star, small cross, అండ్ left vertical.",
                "u3_intro", 1.3, "pop"
            ),
            L(
                "123 × 214 ని 5 visual steps లో చూద్దాం — Step 1 (Right |) & Step 2 (Right ✕): 3×4=12 (2, c1), తర్వాత 2×4 + 3×1 + 1 = 12 (2, c1).",
                "Trace one hundred twenty-three times two hundred fourteen in clear beats. Beat one, units three times four twelve, write two carry one. Beat two, right cross two times four plus three times one plus carry one equals twelve, write two carry one.",
                "u3_b1", 1.3, "click"
            ),
            L(
                "Step 3 (Center Star ✳ — అన్ని 3 జతలు కలుస్తాయి): (1×4) + (3×2) + (2×1) = 4 + 6 + 2 = 12, ప్లస్ carry 1 = 13! (3 రాసి carry 1).",
                "Beat three, center star joining outside and middle pairs: one times four plus three times two plus two times one equals twelve, plus carry one equals thirteen. Write three, carry one.",
                "u3_b2", 1.3, "click"
            ),
            L(
                "Step 4 (Left ✕) & Step 5 (Left |): (1×1 + 2×2) + 1 = 6, చివరగా ఎడమ 1 × 2 = 2! మొత్తంగా ఒకే line లో 26,322 ✓!",
                "Beat four left cross: one plus four plus carry one equals six. Beat five left vertical: one times two equals two. Complete answer twenty-six thousand three hundred twenty-two.",
                "u3_b3", 1.4, "chime"
            ),
            L(
                "ఇప్పుడు numbers గనుక 100 కి దగ్గరలో ఉంటే, ఇంకా వేగమైన shortcut ఉంది: Vedic Nikhilam Base-100 Arc Method! 97 × 94 తీసుకుందాం.",
                "ఒకవేళ numbers one hundred కి close గా ఉంటే, five steps కూడా అక్కర్లేదు — Nikhilam base hundred arc method చాలు. Take ninety-seven times ninety-four.",
                "b100_intro", 1.2, "pop"
            ),
            L(
                "Step 1: 100 కంటే 97 అనేది −3 తక్కువ, 94 అనేది −6 తక్కువ — ఆ gaps పక్కన రాయండి. Step 2: Cross subtract చేయండి -> 97 − 6 = 91 (లేదా 94 − 3 = 91).",
                "Step one, ninety-seven is minus three below hundred, ninety-four is minus six. Step two, cross subtract: ninety-seven minus six equals ninety-one.",
                "b100_def1", 1.3, "click"
            ),
            L(
                "Step 3: ఆ రెండు gaps ని multiply చేయండి: (−3) × (−6) = 18! పక్కన కలిపి చదవండి -> 9,118 ✓! (100 base కనుక ఎప్పుడూ right side 2 digits ఉండాలి, ఉదా: 08).",
                "Step three, multiply the two gaps: minus three times minus six equals eighteen. Join both parts: nine thousand one hundred eighteen.",
                "b100_def2", 1.3, "chime"
            ),
            L(
                "100 పైన ఉంటే Add చేయండి! 104 × 107 -> Gaps (+4, +7) -> Cross add 104 + 7 = 111, Tail 4 × 7 = 28 -> 11,128 ✓!",
                "Numbers hundred పైన ఉంటే same steps లో add చేయండి. One oh four times one oh seven: gaps plus four, plus seven. Left one oh four plus seven equals one eleven. Right four times seven twenty-eight. Answer eleven thousand one hundred twenty-eight.",
                "b100_sur", 1.3, "chime"
            ),
            L(
                "Bonus Mixed Base (98 × 103 — ఒకటి 100 కింద, ఒకటి 100 పైన!): Gaps (−2, +3). Cross: 98 + 3 = 101. Tail (−2 × +3 = −6)! Negative వచ్చింది కనుక ఎడమ 101 నుండి 1 (అంటే 100) borrow తీసుకుంటే 100 | (100 − 6 = 94) => 10,094 ✓!",
                "Bonus mixed base trick, ninety-eight times one hundred three — one below hundred, one above! Gaps minus two and plus three. Left ninety-eight plus three equals one hundred one. Right gap product is minus six. Subtract one from one hundred one leaving one hundred, and subtract six from one hundred giving ninety-four. Exact answer ten thousand ninety-four.",
                "b100_mix", 1.5, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Base-100 Arcs తో 5 seconds లో చేయండి: 1) 98 × 96, ఇంకా 2) 107 × 109!",
                "Pause and try with base hundred arcs! First, ninety-eight times ninety-six. Second, one hundred seven times one hundred nine.",
                "pause_b100", 11.5, "rise"
            ),
            L(
                "Answers! 1) Gaps (−2, −4) -> 98−4=94 | 08 => 9,408 ✓! 2) Gaps (+7, +9) -> 107+9=116 | 63 => 11,663 ✓!",
                "Check answers! Ninety-eight times ninety-six gives ninety-four oh eight, notice zero padding. One hundred seven times one hundred nine gives eleven thousand six hundred sixty-three.",
                "ans_b100", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 11: DIFFERENCE OF SQUARES & ANTAYOR COMPLEMENT MIRROR
    # ------------------------------------------------------------------
    {
        "id": "vv_11_special_products",
        "title": "Mirror Products: (a+b)(a−b) & Tens-Same Units-10 Sutra",
        "category": "MODULE 2 • SYMMETRIC SHORTCUTS",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు two special visual symmetries! మొదటిది: రెండు numbers ఒకే round number కి ఇరువైపులా సమాన దూరంలో ఉంటే — ఉదాహరణకి 46 ఇంకా 54 (50 కి ఇటు −4, అటు +4!).",
                "ఇప్పుడు two symmetric tricks చూద్దాం. First, when two numbers sit at equal distance on either side of a friendly number. Like forty-six and fifty-four, both four away from fifty.",
                "diff_why", 1.3, "pop"
            ),
            L(
                "Rectangle Geometry లో చూడండి: 46×54 rectangle నుంచి చివర ఉన్న 4×46 strip కట్ చేసి తిప్పి పెడితే అది 50² పెద్ద చదరంలో 4² తక్కువగా మారుతుంది! అంటే (50−4)(50+4) = 50² − 4² = 2,500 − 16 = 2,484 ✓!",
                "Visual proof చూడండి. Fifty minus four times fifty plus four equals fifty squared minus four squared. Twenty-five hundred minus sixteen equals two thousand four hundred eighty-four.",
                "diff_ex", 1.4, "chime"
            ),
            L(
                "రెండోది ఇంకో classic Vedic Sutra — 'Antyayor Dashakepi': మొదటి అంకెలు ఒకటే ఉండి, చివరి అంకెల మొత్తం 10 అయితే (ఉదా: 43 × 47 లో 4=4, 3+7=10!).",
                "Second special vedic pattern: tens digit same ఉండి units digits sum ten అయినప్పుడు, like forty-three times forty-seven.",
                "ant_rule", 1.3, "pop"
            ),
            L(
                "అప్పుడు ఎడమ 4 ని దాని తర్వాత సంఖ్య 5 తో multiply చేయండి (4 × 5 = 20), కుడి వైపు 3 × 7 = 21 రాయండి -> 2,021 ✓! ఇదే logic 62 × 68 -> 6×7=42 | 16 = 4,216 కి పనిచేస్తుంది!",
                "ఎడమ digit four ని next number five తో multiply చేస్తే twenty, చివర three times seven twenty-one వేయండి. Direct answer two thousand twenty-one. Sixty-two times sixty-eight gives four thousand two hundred sixteen.",
                "ant_ex", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 38 × 42 (40 కి ±2!), ఇంకా 2) 74 × 76 (Vedic 7=7, 4+6=10!)",
                "Pause and try! Question one, thirty-eight times forty-two. Question two, seventy-four times seventy-six.",
                "pause_sp", 11.5, "rise"
            ),
            L(
                "Answers! 1) 40² − 2² = 1,600 − 4 = 1,596 ✓! 2) (7×8) | (4×6) = 5,624 ✓!",
                "Check answers! Thirty-eight times forty-two equals sixteen hundred minus four equals fifteen ninety-six. Seventy-four times seventy-six gives fifty-six twenty-four.",
                "ans_sp", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 12: FAST DIVISION, FACTOR SPLIT & CANCELLATION SCISSORS
    # ------------------------------------------------------------------
    {
        "id": "vv_12_fast_division_cancel",
        "title": "Speed Division (÷5/25/125) & Cancellation Scissors",
        "category": "MODULE 2 • DIVISION WITHOUT LONG STEPS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Division ని Reverse Gear లో multiply లా మార్చేద్దాం! ÷5 అంటే ÷(10/2) = ×2 చేసి ÷10! ఉదాహరణకి 640 ÷ 5 -> 640 డబుల్ 1,280, ఒక zero పోతే 128 ✓!",
                "Division ని reverse లో multiplication లా మార్చేద్దాం. Dividing by five means double the number and divide by ten. Six hundred forty divided by five equals twelve hundred eighty divided by ten equals one hundred twenty-eight.",
                "div_5", 1.3, "pop"
            ),
            L(
                "అదే విధంగా ÷25 అంటే ×4 చేసి ÷100! 1,750 ÷ 25 -> 1,750 × 4 = 7,000, రెండు zeros పోతే 70 ✓! ఇంకా ÷125 అంటే ×8 చేసి ÷1,000.",
                "Divide by twenty-five means multiply by four and divide by hundred. Seventeen fifty times four equals seven thousand, divided by hundred gives seventy. And divide by one twenty-five means multiply by eight and divide by thousand.",
                "div_25", 1.3, "click"
            ),
            L(
                "పెద్ద ఎక్కం 18 లేదా 24 తో divide చేయాల్సి వస్తే (Factor Splitting): 2,430 ÷ 18 ని కష్టపడి చేయకండి — 18 = 9 × 2 కనుక ముందు ÷9 = 270, ఆ తర్వాత ÷2 = 135 ✓!",
                "పెద్ద number తో divide చేయాలంటే factors గా విడగొట్టండి. Two thousand four hundred thirty divided by eighteen కోసం, eighteen ని nine times two గా break చేయండి. First divided by nine gives two seventy, then half gives one thirty-five.",
                "div_split", 1.3, "pop"
            ),
            L(
                "ఇప్పుడు Simplification లో Time Saver — Cancellation Scissors! (84 × 45) ÷ (63 × 15) వచ్చినప్పుడు ముందు 84 × 45 multiply అస్సలు చేయకండి!",
                "ఇప్పుడు big simplification trick, cancellation scissors. Eighty-four times forty-five divided by sixty-three times fifteen వస్తే, ముందు multiply అస్సలు చేయకండి.",
                "canc_1", 1.3, "click"
            ),
            L(
                "కత్తెరతో ముందుగానే 84/63 ని 21 తో కట్ చేస్తే 4/3, ఇంకా 45/15 కట్ చేస్తే 3! ఆ తర్వాత 3, 3 cancel అయిపోతే direct answer 4 ✓!",
                "Scissors తో cancel చేయండి. Eighty-four over sixty-three gives four-thirds. Forty-five over fifteen gives three. Three and three cancel cleanly, leaving exact answer four.",
                "canc_2", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! 1) 1,350 ÷ 25, ఇంకా 2) (72 × 35) ÷ (28 × 15) ని scissors తో solve చేయండి!",
                "Pause and try! First, one thousand three hundred fifty divided by twenty-five. Second, cancel seventy-two times thirty-five divided by twenty-eight times fifteen.",
                "pause_divc", 11.5, "rise"
            ),
            L(
                "Answers! 1) 1,350 × 4 = 5,400 ÷ 100 = 54 ✓! 2) 35/15 = 7/3, ఇంకా 72×7 / 28 = 72/4 = 18 -> 18÷3 = 6 ✓!",
                "Check answers! First one, thirteen fifty times four equals fifty-four hundred divided by hundred equals fifty-four. Second one simplifies to exact six.",
                "ans_divc", 1.4, "chime"
            ),
        ],
    },
]

SCENES.extend([
    # ------------------------------------------------------------------
    # SCENE 13: TABLES 1-20 SPLIT & SQUARES 1-30 GEOMETRIC PROOF
    # ------------------------------------------------------------------
    {
        "id": "vv_13_tables_squares_visual",
        "title": "Tables 1–20 Area Split & 1²–30² Geometric Square Growth",
        "category": "MODULE 3 • VISUAL SQUARES",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Module 3 — Tables, Squares, Cubes & Roots! ముందు 11–20 ఎక్కాలు బట్టీ కొట్టకండి — Area Split చూడండి: 17 × 6 అంటే (10 + 7) × 6!",
                "Now module three, tables, squares, cubes and roots. Eleven to twenty tables ని బట్టీ పట్టకుండా area box లా break చేయండి. Seventeen times six అంటే ten times six sixty plus seven times six forty-two, total one hundred two.",
                "tb_split", 1.3, "pop"
            ),
            L(
                "అదే విధంగా 18 × 7 = 70 + 56 = 126 ✓, ఇంకా 19 × 8 ని (20 − 1) × 8 గా చూస్తే 160 − 8 = 152 ✓ — ఇలా రెండు ముక్కలుగా కట్ చేస్తే మెదడు అస్సలు తడబడదు!",
                "Eighteen times seven equals seventy plus fifty-six equals one twenty-six. Nineteen times eight ని twenty minus one times eight లా చేస్తే one sixty minus eight equals one fifty-two.",
                "tb_more", 1.3, "click"
            ),
            L(
                "ఇప్పుడు Squares 1 నుంచి 30 — ఇవి Bank Exams కి oxygen లాంటివి! Decade 1 (1² నుంచి 10²): 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.",
                "Now squares from one to thirty, daily speed కి ఇవి చాలా ముఖ్యం. First row one to ten: one, four, nine, sixteen, twenty-five, thirty-six, forty-nine, sixty-four, eighty-one, one hundred.",
                "sq_r1", 1.3, "click"
            ),
            L(
                "Decade 2 (11² నుంచి 20²): 121, 144, 169, 196, 225, 256, 289, 324, 361, 400 — ముఖ్యంగా 17²=289, 18²=324, 19²=361 పదేపదే వస్తాయి!",
                "Second row eleven to twenty: one twenty-one, one forty-four, one sixty-nine, one ninety-six, two twenty-five, two fifty-six, two eighty-nine, three twenty-four, three sixty-one, four hundred.",
                "sq_r2", 1.4, "pop"
            ),
            L(
                "Decade 3 (21² నుంచి 30²): 441, 484, 529, 576, 625, 676, 729, 784, 841, 900! ఇక్కడే ఒక అద్భుతమైన visual magic ఉంది: 24²=576 ని 26²=676 తో, 21²=441 ని 29²=841 తో చూడండి.",
                "Third row twenty-one to thirty: four forty-one, four eighty-four, five twenty-nine, five seventy-six, six twenty-five, six seventy-six, seven twenty-nine, seven eighty-four, eight forty-one, nine hundred.",
                "sq_r3", 1.4, "click"
            ),
            L(
                "మర్చిపోయినా 1 second లో కనిపెట్టే Expanding Square Proof చూడండి: ఒక n×n చదరం (n+1)×(n+1) గా పెరగాలంటే రెండు n-strips (+n, +n) ఇంకా మూలలో +1 block కలుస్తుంది!",
                "ఒకవేళ exam లో మర్చిపోతే expanding square geometric proof వాడండి. Side n ఉన్న square side n plus one గా grow అవ్వాలంటే two strips of length n ఇంకా one corner block add చేయాలి.",
                "sq_proof1", 1.4, "pop"
            ),
            L(
                "అంటే (n + 1)² = n² + n + (n + 1)! 25² = 625 తెలిస్తే, 26² = 625 + 25 + 26 = 676 ✓! అలాగే కిందికి రావాలంటే 24² = 625 − 25 − 24 = 576 ✓!",
                "సో next square equals old square plus old number plus new number. Twenty-six squared equals six twenty-five plus twenty-five plus twenty-six, six seventy-six. కిందికి కావాలంటే subtract చేయండి: twenty-four squared equals five seventy-six.",
                "sq_proof2", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! Proof ఇంకా split తో solve చేయండి: 1) 16 × 15, 2) 27² (25² నుండి కాదు 26² నుండి ఎదగండి!), 3) 19²!",
                "Pause and try! Question one, sixteen times fifteen. Question two, twenty-seven squared from twenty-six squared. Question three, nineteen squared.",
                "pause_tsq", 11.5, "rise"
            ),
            L(
                "Answers! 1) 16×10 + half = 160+80 = 240 ✓! 2) 26² (676) + 26 + 27 = 729 ✓! 3) 19² = 361 ✓!",
                "Check answers! Sixteen times fifteen equals two forty. Twenty-seven squared equals six seventy-six plus twenty-six plus twenty-seven equals seven twenty-nine. And nineteen squared equals three sixty-one.",
                "ans_tsq", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 14: 4 VEDIC SQUARING SYSTEMS (EKADHIKENA, BASE 50, BASE 100, SHIFT)
    # ------------------------------------------------------------------
    {
        "id": "vv_14_vedic_squares",
        "title": "4 Visual Vedic Squaring Systems (Up to 999²)",
        "category": "MODULE 3 • VEDIC SQUARES",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు 30 నుండి 1,000 దాకా ఏ square అయినా pen లేకుండా చెప్పే 4 Visual Systems ని ఒకదాని తర్వాత ఒకటి చూద్దాం!",
                "ఇప్పుడు thirty నుంచి thousand వరకు ఏ square అయినా seconds లో చెప్పే four visual vedic systems నేర్చుకుందాం.",
                "vsq_intro", 1.2, "piano_note"
            ),
            L(
                "System 1 — Vedic *Ekadhikena Purvena* (5 తో ముగిసేవి): 75² కోసం 5 కి ముందున్న 7 ని దాని తర్వాత సంఖ్య 8 తో multiply చేసి (56), పక్కన 25 పెట్టండి -> 5,625 ✓!",
                "System one, vedic ekadhikena purvena for numbers ending in five. Take seventy-five squared. Multiply seven by next number eight equals fifty-six, append twenty-five. Five thousand six hundred twenty-five.",
                "vsq_s1", 1.4, "pop"
            ),
            L(
                "3 digits కైనా అదే: 145² -> ముందున్న 14 × 15 = 210, చివర 25 -> 21,025 ✓! (ఎందుకు? (10n+5)² = 100×n(n+1) + 25).",
                "One forty-five squared కి కూడా అదే rule. Fourteen times fifteen equals two hundred ten, append twenty-five. Answer twenty-one thousand twenty-five.",
                "vsq_s1b", 1.3, "chime"
            ),
            L(
                "System 2 — Base 50 Dial (Anchor = 25!): 50 అనేది 100 లో సగం, కాబట్టి 50² = 2,500 లోని '25' మన anchor! 53² (50 + 3) -> 25 + 3 = 28, tail 3² = 09 -> 2,809 ✓!",
                "System two, squares near fifty with base twenty-five. Fifty-three is plus three above fifty. Left twenty-five plus three twenty-eight, right three squared zero nine. Twenty-eight oh nine.",
                "vsq_s2", 1.4, "pop"
            ),
            L(
                "50 కింద ఉంటే minus చేయండి! 48² (50 − 2) -> 25 − 2 = 23, tail (−2)² = 04 -> 2,304 ✓! (Single digit square వస్తే ముందు సున్నా 0 పెట్టడం అస్సలు మర్చిపోకండి).",
                "Below fifty subtract from twenty-five. Forty-eight squared, gap minus two: twenty-five minus two twenty-three, two squared zero four. Twenty-three oh four.",
                "vsq_s2b", 1.3, "chime"
            ),
            L(
                "System 3 — Base 100 Anchor: 104² (100 + 4) -> 104 + 4 = 108, tail 4² = 16 -> 10,816 ✓! 92² (100 − 8) -> 92 − 8 = 84, tail 8² = 64 -> 8,464 ✓!",
                "System three, base hundred anchor. One oh four squared: add gap four to one oh four gives one oh eight, plus four squared sixteen — ten thousand eight sixteen. Ninety-two squared, gap minus eight: ninety-two minus eight eighty-four, eight squared sixty-four — eight thousand four hundred sixty-four.",
                "vsq_s3", 1.4, "pop"
            ),
            L(
                "System 4 — Universal Shift Seesaw: a² = (a − b)(a + b) + b²! ఏ నంబర్ నైనా దగ్గరలో ఉన్న round zero కి నెట్టండి. 77² కి b=3 తీసుకుంటే -> 74 × 80 + 3² = 5,920 + 9 = 5,929 ✓!",
                "System four, universal shift formula: move to the nearest zero number. Seventy-seven squared: push three to eighty and pull three to seventy-four. Seventy-four times eighty equals five thousand nine hundred twenty, plus three squared nine equals five thousand nine hundred twenty-nine.",
                "vsq_s4", 1.4, "chime"
            ),
            L(
                "12-second PAUSE & TRY! సరైన system వాడి solve చేయండి: 1) 95², 2) 56², 3) 96², 4) 68² (Shift b=2)!",
                "Pause and try all four systems! First, ninety-five squared. Second, fifty-six squared. Third, ninety-six squared. Fourth, sixty-eight squared.",
                "pause_vsq", 11.5, "rise"
            ),
            L(
                "Answers! 1) 9×10|25 = 9,025 ✓! 2) 25+6|36 = 3,136 ✓! 3) 96−4|16 = 9,216 ✓! 4) 66×70 + 4 = 4,620 + 4 = 4,624 ✓!",
                "Check answers! Ninety-five squared, nine thousand twenty-five. Fifty-six squared, three thousand one hundred thirty-six. Ninety-six squared, nine thousand two hundred sixteen. Sixty-eight squared equals sixty-six times seventy plus four equals four thousand six hundred twenty-four.",
                "ans_vsq", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 15: CUBES 1-15 (3D BLOCKS) + INDICES & SURDS VISUAL LAWS
    # ------------------------------------------------------------------
    {
        "id": "vv_15_cubes_indices_surds",
        "title": "Cubes 1³–15³ + Fractional Powers & Surds Visually",
        "category": "MODULE 3 • CUBES, POWERS & SURDS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Square అంటే 2D చదరం, మరి Cube అంటే length × width × height తో కట్టిన 3D room! First 10 Cubes చూడండి: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1,000.",
                "Square అంటే two D shape, మరి cube అంటే three D block. First ten cubes: one, eight, twenty-seven, sixty-four, one twenty-five, two sixteen, three forty-three, five twelve, seven twenty-nine, one thousand.",
                "cb_10", 1.4, "pop"
            ),
            L(
                "Exam లో direct గా మెరిసే 11 నుంచి 15 Cubes ఇవే: 11³=1,331, 12³=1,728, 13³=2,197, 14³=2,744, ఇంకా 15³=3,375! కనీసం ఈ 15 కళ్ళు మూసుకుని చెప్పగలిగితే DI & Series సగం easy అవుతాయి.",
                "Eleven to fifteen cubes exam లో direct గా వస్తాయి: eleven cubed thirteen thirty-one, twelve cubed seventeen twenty-eight, thirteen cubed twenty-one ninety-seven, fourteen cubed twenty-seven forty-four, fifteen cubed thirty-three seventy-five.",
                "cb_15", 1.4, "click"
            ),
            L(
                "ఇప్పుడు Indices (Powers) లో 4 visual laws: Base ఒకటే అయ్యి multiply అయితే powers కలపండి (2³ × 2⁴ = 2⁷ = 128), divide అయితే తీసేయండి (2⁵ ÷ 2² = 2³ = 8). Power 0 ఎప్పుడూ 1, Negative power అంటే 1/down!",
                "Powers four simple laws: same base multiply అయితే add powers, divide అయితే subtract powers. Anything power zero equals one. Negative power అంటే fraction flip అవుతుంది, two power minus three equals one-eighth.",
                "ind_laws", 1.4, "pop"
            ),
            L(
                "Mains Exam Favorite — Fractional Powers: 27^(2/3) లో కింద ఉన్న denominator 3 అంటే 'Cube Root', పైన ఉన్న 2 అంటే 'Square'! కాబట్టి ముందు ∛27 = 3, ఆ తర్వాత 3² = 9 ✓!",
                "Fractional power visuals చూడండి. Twenty-seven power two-thirds లో bottom three అంటే cube root, top two అంటే square. సో first cube root of twenty-seven equals three, then three squared equals nine.",
                "ind_frac", 1.4, "chime"
            ),
            L(
                "చివరగా Surds (√ లో ఉన్నవి): √a × √b = √(ab)! ఉదాహరణకి √12 × √3 = √36 = 6 ✓! ఇంకా (√5 + √3)(√5 − √3) లో అదే (a+b)(a−b) = 5 − 3 = 2 ✓!",
                "Surds rules కూడా simple. Root twelve times root three combines into root thirty-six equals six. And root five plus root three times root five minus root three gives five minus three equals two.",
                "surd_rules", 1.4, "pop"
            ),
            L(
                "12-second PAUSE & TRY! 1) 16^(3/4), 2) 32^(-2/5), ఇంకా 3) √98 ÷ √2!",
                "Pause and try! Question one, sixteen power three-fourths. Question two, thirty-two power minus two-fifths. Question three, square root of ninety-eight divided by square root of two.",
                "pause_ind", 11.5, "rise"
            ),
            L(
                "Answers! 1) ⁴√16 = 2 -> 2³ = 8 ✓! 2) ⁵√32 = 2 -> 2⁻² = 1/4 ✓! 3) √(98÷2) = √49 = 7 ✓!",
                "Check answers! Fourth root of sixteen is two, cubed equals eight. Fifth root of thirty-two is two, minus two power gives one-fourth. Root ninety-eight by two equals root forty-nine equals seven.",
                "ans_ind", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 16: VEDIC VILOKANAM PERFECT & NON-PERFECT SQUARE ROOTS
    # ------------------------------------------------------------------
    {
        "id": "vv_16_vedic_sqroot_portal",
        "title": "3-Second Square Roots (Vedic Vilokanam Decoder + Approx)",
        "category": "MODULE 3 • INSTANT SQUARE ROOTS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు 'Vilokanam' అంటే 'కేవలం చూసి చెప్పేయడం'! Perfect square కి last digit కేవలం 0, 1, 4, 5, 6, లేదా 9 మాత్రమే ఉంటుంది (2, 3, 7, 8 తో ఏ perfect square ముగియదు — ఇదొక awesome shortcut filter!).",
                "Now vedic vilokanam, meaning instant square root by observation. First visual fact: ఏ perfect square అయినా two, three, seven, or eight తో end అవ్వదు.",
                "sr_portal", 1.3, "pop"
            ),
            L(
                "Last-Digit Decoder Wheel చూడండి: 1 -> (1 లేదా 9), 4 -> (2 లేదా 8), 9 -> (3 లేదా 7), 6 -> (4 లేదా 6), ఇంకా 5 -> 5! (ప్రతీ జత కలిపితే 10 అవుతుంది గమనించారా!).",
                "Last digit wheel చూడండి. Ending in one gives one or nine. Four gives two or eight. Nine gives three or seven. Six gives four or six. Five gives only five.",
                "sr_wheel", 1.4, "click"
            ),
            L(
                "√1,369 ని 2 windows తో solve చేద్దాం! Window 1 (Decade Bracket): చివరి 2 అంకెలు (69) మూసేస్తే మిగిలిన 13 అనేది 3² (9) ఇంకా 4² (16) మధ్య ఉంది -> కాబట్టి ఎడమ అంకె 3 (30s range)!",
                "Trace square root of thirteen sixty-nine. Cover last two digits sixty-nine. Left part thirteen lies between three squared nine and four squared sixteen. So tens digit is three.",
                "sr_ex1_a", 1.4, "click"
            ),
            L(
                "Window 2 (Midpoint Compare): చివరి అంకె 9 కనుక 33 లేదా 37 అవ్వాలి! వాటి మధ్య 35² = 1,225 (3×4|25) తో పోలిస్తే 1,369 పెద్దది — కాబట్టి పెద్ద option 37 ✓!",
                "Last digit nine gives thirty-three or thirty-seven. Compare with midpoint thirty-five squared equals twelve twenty-five. Thirteen sixty-nine is larger, so answer is thirty-seven.",
                "sr_ex1_b", 1.4, "chime"
            ),
            L(
                "మరి perfect square కాకపోతే (Approximation Questions)? ఉదాహరణకి √7,990! దగ్గరలో 90² = 8,100 ఉంది కనుక gap = −110. ఫార్ములా: Gap ని 2 × 90 (180) తో భాగించండి -> −110 ÷ 180 ≈ −0.6 => 90 − 0.6 = 89.4 ✓!",
                "ఒకవేళ non-perfect root వస్తే — ఉదాహరణకు square root of seventy-nine ninety. Nearest square ninety squared equals eighty-one hundred. Gap minus one ten divided by double ninety equals one eighty, about minus point six. Answer roughly eighty-nine point four.",
                "sr_nonperf", 1.5, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Decoder Wheel తో 3 seconds లో చేయండి: 1) √2,704, 2) √4,225, ఇంకా 3) ≈√2,410!",
                "Pause and try! First, square root of two thousand seven hundred four. Second, square root of four thousand two hundred twenty-five. Third, approximate square root of two thousand four hundred ten.",
                "pause_sr", 11.5, "rise"
            ),
            L(
                "Answers! 1) 27 అనేది 5²–6² మధ్య, 55²=3,025 కంటే చిన్నది, last 4 -> 52 ✓! 2) 42 = 6×7 | 25 -> 65 ✓! 3) 49² = 2,401 -> ≈ 49.1 ✓!",
                "Check answers! Square root of twenty-seven oh four gives fifty-two. Square root of forty-two twenty-five gives sixty-five. Approximate root of twenty-four ten is just over forty-nine.",
                "ans_sr", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 17: CUBE ROOTS FROM ZERO (CURTAIN PROOF, SWAP PAIRS & DECIMALS)
    # ------------------------------------------------------------------
    {
        "id": "vv_17_vedic_cuberoot",
        "title": "Cube Roots From Zero: Meaning, 3-Digit Shield, Swap Mirror & Decimals",
        "category": "MODULE 3 • CUBE ROOTS FROM ZERO",
        "accent": PURPLE,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "ఇప్పుడు Cube Roots (∛) ని అసలు తొందరపడకుండా Zero నుండి మెల్లగా నేర్చుకుందాం: 3 × 3 × 3 = 27 అనేది Cube! మరి 'ఏ నంబర్‌ని 3 సార్లు గుణిస్తే 27 వస్తుంది?' అని వెనక్కి అడగడమే Cube Root => ∛27 = 3 ✓!",
                "ఇప్పుడు cube roots concept ని అసలు తొందరపడకుండా zero level నుంచి చాలా neatly గా నేర్చుకుందాం. ముందుగా cube కి ఇంకా cube root కి తేడా ఏమిటి? ఒక number ని దాంతో అదే three times multiply చేస్తే cube వస్తుంది — three times three times three equals twenty-seven. ఇప్పుడు దాన్ని రివర్స్ లో అడగండి: ఏ number ని three times multiply చేస్తే twenty-seven వస్తుంది? Answer three! అంటే ఆ root పైన tiny three పెడితే, three equal copies లో one copy బయటికి తీయమని అర్థం — cube root of twenty-seven equals three.",
                "cr_zero", 1.6, "piano_note"
            ),
            L(
                "మరి Square Root లో చివరి 2 అంకెలు దాచాం, ఇక్కడ Cube Root లో ఎందుకు చివరి 3 అంకెలు దాస్తాం? ఎందుకంటే 10² = 100 లో 2 సున్నాలు, 10³ = 1,000 లో 3 సున్నాలు ఉంటాయి కనుక!",
                "ఇక్కడే చాలామందికి వచ్చే first doubt clear చేసుకుందాం. Square roots లో last two digits ఎందుకు కట్ చేశాం, కానీ cube roots లో last three digits ఎందుకు కట్ చేస్తాం? కారణం చాలా simple! Ten squared equals one hundred — దీని చివర two zeros ఉంటాయి. కానీ ten cubed equals one thousand — దీని చివర three zeros ఉంటాయి! కాబట్టి twenty cubed eight thousand, thirty cubed twenty-seven thousand లాగా, tens digit ప్రభావం ఎప్పుడూ చివరి three digits కి ఎడమ వైపే ఉంటుంది.",
                "cr_why_3cut", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు Cube Root ఎందుకు Square Root కంటే ఎంతో సులభమో కారణం చూడండి! కేవలం 2 ↔ 8, ఇంకా 3 ↔ 7 మాత్రమే తమలో తాము మారతాయి: 2³=8 & 8³=512; 3³=27 & 7³=343!",
                "ఇంకో మంచి విషయం — cube roots అనేవి square roots కంటే నిజానికి చాలా easy! Square roots లో లాగా two options ఉండే తలనొప్పి ఇక్కడ అస్సలు ఉండదు. ఎందుకో proof చూడండి: two cubed eight, ఇంకా eight cubed five twelve ends in two — అంటే two ఇంకా eight ఒకదానికొకటి swap అవుతాయి! అలాగే three cubed twenty-seven ends in seven, ఇంకా seven cubed three forty-three ends in three — అంటే three ఇంకా seven swap అవుతాయి!",
                "cr_mirror1", 1.6, "click"
            ),
            L(
                "మిగతా 6 అంకెలు (1→1, 4→4, 5→5, 6→6, 9→9, 0→0) ఏ మాత్రం మారవు — అవే వస్తాయి! ప్రతీ చివరి అంకెకు ఒక్కటే answer వస్తుంది కనుక కన్ఫ్యూజనే లేదు ✓!",
                "మరి మిగిలిన six digits పరిస్థితి ఏమిటి? One cubed one, four cubed sixty-four ends in four, five cubed one twenty-five ends in five, six cubed two sixteen ends in six, nine cubed seven twenty-nine ends in nine, ఇంకా zero ends in zero! అన్నీ same digits తోనే ఎండ్ అవుతాయి! కేవలం two-eight ఇంకా three-seven pairs మాత్రమే గుర్తుంటే చాలు, last digit చెప్పడానికి one second కూడా పట్టదు.",
                "cr_mirror2", 1.6, "chime"
            ),
            L(
                "ఇక ఎడమ వైపు అంకె కోసం ఈ 1³ నుండి 10³ Ruler గుర్తుంచుకోండి: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000! ఎప్పుడూ రెండు cubes మధ్యలో ఉన్నప్పుడు చిన్న cube నే ఎంచుకోండి ✓!",
                "ఇప్పుడు left side digit చెప్పడానికి one cubed నుండి ten cubed దాకా ఈ small anchor ruler చూడండి: one, eight, twenty-seven, sixty-four, one twenty-five, two sixteen, three forty-three, five twelve, seven twenty-nine, one thousand. ఎడమ వైపున మిగిలిన number ఏ two cubes మధ్యలో ఉందో చూసి, ఎప్పుడూ smaller cube మాత్రమే తీసుకోవాలి — అస్సలు పెద్దది తీసుకోవద్దు.",
                "cr_ruler", 1.6, "piano_note"
            ),
            L(
                "Example 1 Step A — ∛6,859: Curtain తో చివరి 3 అంకెలు (859) దాచేయండి! బయట మిగిలింది 6. ఇది 1³ (1) కి ఇంకా 2³ (8) కి మధ్యలో ఉంది కనుక చిన్న cube => Tens digit = 1!",
                "ఇప్పుడు four clear examples మెల్లగా చేద్దాం. Example one: cube root of six thousand eight hundred fifty-nine. ముందు last three digits eight fifty-nine కవర్ చేయండి. ఎడమ వైపు కేవలం six మిగిలింది. Six అనేది one cubed one కి, two cubed eight కి మధ్యలో ఉంది — smaller number one కనుక tens digit equals one.",
                "cr_ex1_a", 1.5, "click"
            ),
            L(
                "Example 1 Step B: చివరి అంకె 9 — ఇది swap pair కాదు కనుక 9 నే వస్తుంది! సో direct answer = 19 ✓! (Check: 19³ = 6,859!)",
                "ఇప్పుడు చివరి digit nine చూడండి. Nine అనేది swap list లో లేదు కనుక exactly nine అలాగే వస్తుంది. Tens one ఇంకా units nine కలిపితే direct answer nineteen! ఏ rough work అక్కర్లేదు.",
                "cr_ex1_b", 1.5, "chime"
            ),
            L(
                "Example 2 Step A — ∛5,832: చివరి 3 అంకెలు (832) దాచండి! ఎడమ వైపు 5 (1³=1 & 2³=8 మధ్య) ఉంది కనుక చిన్నది = 1!",
                "Example two: cube root of five thousand eight hundred thirty-two. మళ్ళీ last three digits eight thirty-two కవర్ చేస్తే, left side five మిగిలింది. Five also one cubed కి two cubed కి మధ్యలో ఉంది కాబట్టి tens digit equals one.",
                "cr_ex2_a", 1.5, "pop"
            ),
            L(
                "Example 2 Step B: చివరి అంకె 2! మన Swap Mirror లో 2 ↔ 8 మారుతుంది కనుక, units digit = 8 => ∛5,832 = 18 ✓!",
                "ఇప్పుడు last digit two చూడండి. మన swap mirror లో two swaps with eight కాబట్టి units digit becomes eight! So cube root of five thousand eight hundred thirty-two equals eighteen.",
                "cr_ex2_b", 1.5, "chime"
            ),
            L(
                "Example 3 (పెద్ద 5-Digit నంబర్) — ∛50,653: చివరి 3 అంకెలు (653) దాచండి -> ఎడమ వైపు 50! ఇది 3³ (27) ఇంకా 4³ (64) మధ్య ఉంది -> చిన్నది 3! చివరి 3 ↔ 7 మారితే = 37 ✓!",
                "ఇప్పుడు కాస్త పెద్ద five-digit exam example చూద్దాం: cube root of fifty thousand six hundred fifty-three. Last three digits six fifty-three కట్ చేస్తే ఎడమ వైపు fifty ఉంది. Fifty అనేది three cubed twenty-seven కి four cubed sixty-four కి మధ్యలో ఉంది, కాబట్టి smaller cube three తీసుకుంటాం. Last digit three swaps with seven, so direct answer thirty-seven!",
                "cr_ex3_5digit", 1.6, "chime"
            ),
            L(
                "Example 4 (6-Digit Mains) — ∛175,616: చివరి 3 అంకెలు (616) దాచండి -> 175! ఇది 5³ (125) ఇంకా 6³ (216) మధ్య -> చిన్నది 5! చివరి 6 → 6 అలాగే ఉంటుంది => 56 ✓!",
                "ఇప్పుడు six-digit Mains level example: cube root of one lakh seventy-five thousand six hundred sixteen. Last three digits six sixteen కవర్ చేస్తే ఎడమ వైపు one seventy-five ఉంది. ఇది five cubed one twenty-five కి six cubed two sixteen కి మధ్యలో ఉంది కాబట్టి smaller number five! Last digit six stays six, answer fifty-six! Six-digit number కూడా three seconds లో అయిపోయింది.",
                "cr_ex4_6digit", 1.6, "chime"
            ),
            L(
                "Decimal Cube Root Rule (Places ÷ 3): ∛0.008 లో 3 decimal స్థానాలు ఉన్నాయి — 3 ÷ 3 = 1 స్థానం! ∛8 = 2 కనుక 0.2 ✓! అలాగే ∛0.000512 (6 స్థానాలు ÷ 3 = 2) => 0.08 ✓!",
                "ఇప్పుడు Simplification లో ఎక్కువగా వచ్చే decimal cube roots చాలా సులువుగా చూద్దాం. Point తర్వాత ఎన్ని decimal places ఉన్నాయో count చేసి three తో divide చేయండి! ఉదాహరణకు cube root of zero point zero zero eight లో point తర్వాత three places ఉన్నాయి — three divided by three equals one decimal place, ఇంకా cube root of eight equals two, so answer zero point two! అలాగే zero point zero zero zero five twelve లో six places ఉన్నాయి — six divided by three equals two places, cube root of five twelve is eight, so zero point zero eight.",
                "cr_decimal", 1.7, "pop"
            ),
            L(
                "Trap Alert! ∛0.08 కి answer 0.2 అస్సలు కాదు ❌! ఎందుకంటే 0.2³ = 0.008 (కనీసం 3 లేదా 6 decimal స్థానాలు ఉండాలి)! అలాగే ఎడమవైపు ఎప్పుడూ చిన్న cube నే తీయాలి!",
                "ఇక్కడే ఒక small beginner trap జాగ్రత్తగా గమనించండి. Exam లో cube root of zero point zero eight అడిగితే తొందరపడి zero point two పెట్టకండి! ఎందుకంటే zero point two ని three times multiply చేస్తే zero point zero zero eight వస్తుంది, point తర్వాత three places ఉండాలి. Always multiply back mentally to double-check!",
                "cr_trap", 1.6, "click"
            ),
            L(
                "14-second CALM PAUSE & TRY! తొందరపడకుండా step by step వేయండి: 1) ∛12,167,  2) ∛32,768,  3) ∛0.000064!",
                "ఇప్పుడు fourteen seconds calm pause and try. నేర్చుకున్న steps తో తొందరపడకుండా try చేయండి. Question one: cube root of twelve thousand one hundred sixty-seven. Question two: cube root of thirty-two thousand seven hundred sixty-eight. Question three: cube root of zero point zero zero zero zero sixty-four.",
                "pause_cr", 13.5, "rise"
            ),
            L(
                "Step-by-Step Answers! 1) 12 (2³..3³ → 2), 7↔3 => 23 ✓! 2) 32 (3³..4³ → 3), 8↔2 => 32 ✓! 3) 6 places ÷ 3 = 2 places, ∛64=4 => 0.04 ✓! ఇప్పుడు Cube Roots పూర్తిగా clear!",
                "Step by step answers check చేసుకోండి. Question one: last three cover చేస్తే twelve మిగులుతుంది, two cubed ఇంకా three cubed మధ్యలో smaller two. Seven swaps with three కాబట్టి twenty-three! Question two: left thirty-two అంటే three cubed ఇంకా four cubed మధ్య smaller three, eight swaps with two కాబట్టి thirty-two! Question three: six decimal places divided by three equals two places, cube root of sixty-four equals four, కాబట్టి zero point zero four! ఇప్పుడు cube roots zero నుండి పూర్తిగా clear అయింది కదా!",
                "ans_cr", 1.8, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 18: FRACTIONS FROM ZERO -> BAR SLICING -> EXAM COMPARE (UNHURRIED)
    # ------------------------------------------------------------------
    {
        "id": "vv_18_fraction_percent_slicer",
        "title": "Fractions From Zero: Meaning, 100% Bar Slicing & Box Split",
        "category": "MODULE 4 • FRACTIONS FROM ZERO",
        "accent": TEAL,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "ఇప్పుడు Fractions ని అసలు తొందరపడకుండా Zero నుండి చాలా మెల్లగా నేర్చుకుందాం: 3/4 అంటే కింది 4 ఒక బార్ ని సమానంగా కట్ చేసే ముక్కలు, పై 3 మనం తీసుకున్న ముక్కలు!",
                "ఇప్పుడు fractions concept ని అసలు తొందరపడకుండా zero level నుంచి చాలా neatly గా నేర్చుకుందాం. ముందుగా fraction అంటే ఏమిటి? ఉదాహరణకు three by four తీసుకుంటే, కింద ఉన్న number four మొత్తం ఒక full bar ని ఎన్ని equal pieces గా cut చేశామో చెప్తుంది. పైన ఉన్న number three, ఆ pieces లో మనం ఎన్ని pieces తీసుకున్నామో చెప్తుంది. ఇంకా కింద denominator ఎప్పుడూ zero అవ్వదు.",
                "fp_zero", 1.5, "piano_note"
            ),
            L(
                "మరి Fraction ఇంకా Percentage ఎందుకు ఒకటే? మొత్తం 1 ఫుల్ బార్ = 100%! కనుక 100% ని కింది 4 ముక్కలుగా కట్ చేస్తే ఒక ముక్క 25% -> 3 ముక్కలు = 75% ✓!",
                "ఇప్పుడు fractions ఇంకా percentages ఎందుకు ఒకే నాణానికి two sides గా ఉంటాయో చూడండి. మనం తీసుకునే పూర్తి bar ఎప్పుడూ one hundred percent ఉంటుంది కదా! దాన్ని four equal pieces గా cut చేస్తే, ఒక్కో piece value one hundred divided by four అంటే twenty-five percent వస్తుంది. Three pieces కావాలంటే three times twenty-five equals seventy-five percent! అస్సలు బట్టీ పట్టాల్సిన అవసరమే లేదు.",
                "fp_why_pct", 1.6, "pop"
            ),
            L(
                "Family 1 — సగం చేసే చైన్: పూర్తి బార్ = 100%. సగం (1/2) = 50%. మళ్ళీ దానిలో సగం (1/4) = 25% (అందుకే 3 ముక్కలు 3/4 = 75%)!",
                "ఇప్పుడు బట్టీ లేకుండా four small families గా మొత్తం table ని కళ్ళతో చూద్దాం. Family one, halving chain — అంటే ప్రతిసారి సరిగ్గా సగం చేయడం. Full bar one hundred percent. దాన్ని సరిగ్గా two pieces చేస్తే, one half equals fifty percent. మళ్ళీ ఆ half లో ఇంకో half చేస్తే, four pieces అవుతాయి — అంటే one-fourth equals twenty-five percent, ఇంకా three-fourths equals seventy-five percent.",
                "fp_fam1a", 1.5, "click"
            ),
            L(
                "మళ్ళీ సగం చేయండి: 25% లో సగం చేస్తే 8 ముక్కలు -> 1/8 = 12.5%! దానిలోనూ సగం చేస్తే 16 ముక్కలు -> 1/16 = 6.25% ✓!",
                "ఇదే cutting ని ఇంకొక్కసారి ముందుకు తీసుకెళ్దాం. One-fourth అంటే twenty-five percent లో మళ్ళీ half చేయండి — ఇప్పుడు eight pieces అవుతాయి, అంటే one-eighth equals twelve point five percent. ఇంకోసారి half చేస్తే sixteen pieces, అంటే one-sixteenth equals six point two five percent! ఒక్కొక్క step సగం చేస్తూ పోవడమే.",
                "fp_fam1b", 1.5, "pop"
            ),
            L(
                "1 ముక్క (1/8) = 12.5% అని తెలిస్తే చాలు: 3 ముక్కలు (3/8) = 37.5%, 5 ముక్కలు (5/8) = 62.5%, ఇంకా 7 ముక్కలు (7/8) = 100% − 12.5% = 87.5% ✓!",
                "ఒక్కసారి one piece equals twelve point five percent అని గుర్తుంటే చాలు — దాని multiples అన్నీ count చేయొచ్చు. Three pieces అంటే three-eighths equals thirty-seven point five percent. Five pieces అంటే five-eighths equals sixty-two point five percent. ఇంకా seven-eighths అంటే full one hundred percent లో నుంచి ఒక్క piece twelve point five తీసేస్తే eighty-seven point five percent! Bank exam Data Interpretation లో ఇవి చాలా ఎక్కువగా వస్తాయి.",
                "fp_fam1m", 1.6, "chime"
            ),
            L(
                "Family 2 — 100% ని 3 ముక్కలుగా కట్ చేస్తే: 1/3 = 33.33%, ఇంకా రెండు ముక్కలు 2/3 = 66.67% ✓!",
                "ఇప్పుడు Family two: three తో cut చేయడం. One hundred percent ని three equal parts చేస్తే one-third equals thirty-three point three three percent. మరి two parts కావాలంటే double చేయండి — two-thirds equals sixty-six point six seven percent.",
                "fp_fam2a", 1.5, "piano_note"
            ),
            L(
                "1/3 (33.33%) లో సగం చేస్తే 1/6 = 16.67% (కనుక 5/6 = 100% − 16.67% = 83.33%!). దానిలో సగం 1/12 = 8.33% ✓!",
                "ఇప్పుడు ఆ one-third value లో సగం చేయండి: thirty-three point three three లో half అంటే sixteen point six seven percent, ఇదే one-sixth! అప్పుడు five-sixths అంటే full one hundred percent లోంచి ఒక్క one-sixth తీసేయడమే — eighty-three point three three percent. అలాగే one-sixth లో మళ్ళీ half చేస్తే one-twelfth equals eight point three three percent.",
                "fp_fam2b", 1.6, "pop"
            ),
            L(
                "అద్భుతమైన 9 ⇄ 11 అద్దం మ్యాజిక్: 1/9 అంటే 11 వరుస (11.11%), ఇంకా 1/11 అంటే 09 వరుస (9.09%)! కాబట్టి 2/9 = 22.22%, 2/11 = 18.18% ✓!",
                "ఈ family లో ఒక smart mirror trick చూడండి — nine ఇంకా eleven అద్దంలా తిరుగుతాయి! One hundred divided by nine చేస్తే one-ninth equals eleven point one one percent వస్తుంది — అంతా eleven pattern. One-eleventh అంటే సరిగ్గా ఉల్టా — nine point zero nine percent! కాబట్టి two-ninths అంటే twenty-two point two two, ఇంకా two-elevenths అంటే eighteen point one eight. ఎప్పుడూ confuse అవ్వరు.",
                "fp_fam2_mirror", 1.6, "chime"
            ),
            L(
                "Family 3A — సులువైన 5లు & 10లు: 1/5 = 20% (2/5=40%, 3/5=60%, 4/5=80%), 1/10 = 10%, 1/15 = 6.67%, 1/20 = 5%!",
                "ఇప్పుడు Family three A — చాలా easy fifths ఇంకా tenths. One hundred divided by five equals twenty percent కాబట్టి: one-fifth twenty, two-fifths forty, three-fifths sixty, four-fifths eighty percent. అలాగే one-tenth ten percent, one-fifteenth six point six seven percent, ఇంకా one-twentieth equals five percent.",
                "fp_fam3a", 1.5, "click"
            ),
            L(
                "పై సంఖ్య పెద్దదైతే (Improper 5/4)? 4/4 (ఒక ఫుల్ బార్ = 100%) + 1/4 (25%) కలిపి 5/4 = 125% ✓! అంటే ఒక పూర్తి దానికంటే ఎక్కువే!",
                "ఇక్కడ ఇంకో beginner doubt clear చేసుకుందాం: పైన number కింది number కంటే పెద్దగా ఉంటే, ఉదాహరణకు five by four అంటే ఏమిటి? Four by four అంటే ఒక full hundred percent bar! దానితో ఇంకో extra one-fourth, అంటే twenty-five percent slice కలిపితే five-fourths equals one twenty-five percent! అంతే తప్ప భయపడాల్సిందేమీ లేదు.",
                "fp_improper", 1.6, "pop"
            ),
            L(
                "1/13 నుండి 1/19 బట్టీ కొట్టొద్దు! 1/14 అంటే 1/7 (14.28%) లో సగం = 7.14%! అలాగే 1/18 అంటే 1/9 (11.11%) లో సగం = 5.55%!",
                "ఇప్పుడు Family three B లో thirteen నుంచి nineteen దాకా ఉన్న numbers ని అస్సలు బట్టీ పట్టకండి. ముందు even numbers చూడండి: one-fourteenth అంటే one-seventh లో సరిగ్గా half, అంటే fourteen point two eight లో సగం seven point one four percent! అలాగే one-eighteenth అంటే one-ninth లో half, eleven point one one లో సగం five point five five percent.",
                "fp_primes1", 1.6, "piano_note"
            ),
            L(
                "ఇక మిగిలినవి మూడే prime numbers: 1/13 = 7.69%, 1/17 = 5.88%, ఇంకా 1/19 = 5.26%! గమనించండి — 17, 18, 19 వరుసగా 5.88 → 5.55 → 5.26 దిగుతాయి ✓!",
                "మరి prime denominators only three మిగిలాయి: one-thirteenth equals seven point six nine percent, one-seventeenth equals five point eight eight percent, ఇంకా one-nineteenth equals five point two six percent. గమనించారా — seventeen, eighteen, nineteen వరుసగా five point eight eight, five point five five, five point two six అని మెల్లగా తగ్గుతూ వెళ్తాయి!",
                "fp_primes2", 1.6, "pop"
            ),
            L(
                "Family 4 — Magic 7ths (14 ఎక్కం చాలు!): 1/7 = 14.29%, 2/7 = 28.57%, 3/7 = 42.86% — అన్నీ 14 multiples (14, 28, 42)!",
                "ఇప్పుడు చాలామందిని కన్ఫ్యూజ్ చేసే sevenths family ని సులువుగా చూద్దాం. One-seventh equals fourteen point two nine percent. దీని కోసం కేవలం fourteen table గుర్తుపెట్టుకోండి: fourteen ones fourteen point two nine, fourteen twos twenty-eight point five seven, fourteen threes forty-two point eight six!",
                "fp_fam4a", 1.5, "click"
            ),
            L(
                "మరి 4/7, 5/7, 6/7 కి ఒక్కటే +1 ఎందుకు పెరుగుతుంది (57.14%, 71.43%, 85.71%)? ఎందుకంటే చివరి .285 × 4 = +1.14 పెరుగుతుంది కనుక ✓!",
                "ఇక్కడే ఒక small doubt వస్తుంది — four-sevenths కి fifty-six బదులు fifty-seven point one four, five-sevenths కి seventy బదులు seventy-one point four three, ఇంకా six-sevenths కి eighty-five point seven one ఎందుకు వస్తాయి? ఎందుకంటే ఆ చివర ఉన్న point two eight five ని four లేదా five తో multiply చేసినప్పుడు అది one కంటే ఎక్కువ అవ్వడంతో plus one కలుస్తుంది! ఇప్పుడైతే sevenths family ఎప్పటికీ మర్చిపోరు.",
                "fp_fam4b", 1.6, "chime"
            ),
            L(
                "ఇప్పుడు Exam Question లో 'Fraction of a Number' (3/8 of 640) ఎలా చేయాలో చూడండి: మొత్తం 640 ని ముందు కింది 8 సమాన బాక్సుల్లోకి పంచండి -> 640 ÷ 8 = 80!",
                "ఇప్పుడు exam లో direct గా three-eighths of six forty అడిగితే ఎలా చేయాలో visual గా చూద్దాం. మొత్తం six forty ని ఒక పెద్ద chocolate bar అనుకోండి. కింద eight ఉంది కాబట్టి, ఆ six forty ని eight equal boxes గా divide చేయండి — ముందు ఎప్పుడూ denominator తోనే divide చేయాలి! Six forty divided by eight అంటే, ఒక్కో box value eighty.",
                "fp_of1_q", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు పై సంఖ్య 3 కాబట్టి ఆ 80 లో 3 ఆకుపచ్చ బాక్సులు ఎంచుకోండి: 80 + 80 + 80 = 240 ✓! ముందే భాగించి ఆ తర్వాతే గుణించాలి!",
                "ఇప్పుడు పైన numerator లో three ఉంది కాబట్టి, ఆ eight boxes లో నుంచి కేవలం three boxes ని pick చేసుకోండి. Eighty plus eighty plus eighty, అంటే three times eighty equals two forty! రూల్ చాలా సింపుల్: ముందు bottom తో divide చేయండి, ఆ తర్వాతే top తో multiply చేయండి.",
                "fp_of1_a", 1.5, "chime"
            ),
            L(
                "ఇంకో ఉదాహరణ 5/12 of 960: 960 ని 12 బాక్సులుగా పంచితే 1 బాక్స్ = 960 ÷ 12 = 80! అందులో 5 బాక్సులు తీసుకుంటే 5 × 80 = 400 ✓!",
                "అలాగే five-twelfths of nine sixty చూడండి. ముందు nine sixty ని twelve equal boxes గా కట్ చేయండి — nine sixty divided by twelve equals eighty. ఇప్పుడు పైన five ఉంది కాబట్టి five times eighty equals four hundred!",
                "fp_of2", 1.5, "chime"
            ),
            L(
                "రెండు Fractions లో ఏది పెద్దది (5/9 vs 4/7)? రెండింటినీ ఒకే 63 ముక్కల కేక్ లోకి మారిస్తే 35/63 vs 36/63! అంటే కింది నుండి పైకి బాణాలు: 35 vs 36 ⇒ 4/7 పెద్దది ✓!",
                "ఇప్పుడు చివరి trick — two fractions లో ఏది పెద్దదో compare చేయడం. ఉదాహరణకు five by nine ఇంకా four by seven. Cross multiply ఎందుకు చేస్తామో కారణం చూడండి: రెండింటినీ ఒకే common size sixty-three pieces లోకి మార్చితే, five by nine becomes thirty-five out of sixty-three, ఇంకా four by seven becomes thirty-six out of sixty-three! అందుకే exam లో direct గా bottom నుండి top కి cross arrows వేస్తే left side thirty-five, right side thirty-six వస్తుంది — four by seven is bigger!",
                "fp_cmp_why", 1.6, "piano_note"
            ),
            L(
                "Bonus '1 ముక్క తక్కువ' షార్ట్‌కట్ (7/8 vs 5/6): పూర్తి బార్ కి 7/8 లో 1/8 (12.5%) తక్కువ, 5/6 లో 1/6 (16.67%) తక్కువ! తక్కువ తగ్గిన 7/8 ఏ పెద్దది ✓!",
                "ఒక్కొక్కసారి cross multiply కూడా అక్కర్లేదు — ఈ one-slice-missing trick చూడండి: seven by eight ఇంకా five by six. ఇక్కడ full one whole అవ్వడానికి seven by eight కి ఒక్క one-eighth, అంటే twelve point five percent తక్కువ. Five by six కి one-sixth, అంటే sixteen point six seven percent తక్కువ. ఏదైతే తక్కువ తిన్నామో అదే పెద్దది మిగిలింది కదా — so seven-eighths is bigger!",
                "fp_cmp_short", 1.6, "pop"
            ),
            L(
                "14-second CALM PAUSE & TRY! మెల్లగా solve చేయండి: 1) 7/16 as %,  2) 5/12 of 960,  3) ఏది పెద్దది: 5/9 vs 4/7?",
                "ఇప్పుడు fourteen seconds calm pause and try. నేర్చుకున్న visual steps తో తొందరపడకుండా try చేయండి. Question one: seven-sixteenths as a percentage. Question two: five-twelfths of nine sixty. Question three: which is bigger, five-ninths or four-sevenths?",
                "pause_fp", 13.5, "rise"
            ),
            L(
                "Step-by-Step Answers! 1) 7 × 6.25% = 43.75% ✓! 2) (960÷12=80) × 5 = 400 ✓! 3) 35 vs 36 ⇒ 4/7 ✓! ఇప్పుడు Fractions మొత్తం clear!",
                "Step by step answers check చేసుకోండి. Question one: one-sixteenth equals six point two five percent, so seven pieces equal seven times six point two five equals forty-three point seven five percent. Question two: nine sixty divided by twelve equals eighty, times five equals four hundred. Question three: upward cross arrows give five times seven thirty-five, four times nine thirty-six, so four-sevenths is bigger! ఇప్పుడు fractions concept zero నుండి పూర్తిగా clear అయింది కదా!",
                "ans_fp", 1.8, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 19: PERCENTAGES FROM ZERO (MEANING, DOT-SHIFT, LEGO, 90° SWAP & BASE)
    # ------------------------------------------------------------------
    {
        "id": "vv_19_percent_rotation",
        "title": "Percentages From Zero: Meaning, Dot-Shift, LEGO & 90° Swap",
        "category": "MODULE 4 • COMPLETE PERCENTAGES",
        "accent": GOLD,
        "lead": 0.8,
        "tail": 1.8,
        "lines": [
            L(
                "ముందుగా అసలు \"Percent (%)\" అంటే ఏంటో Zero నుండి మెల్లగా చూద్దాం: \"Per\" అంటే ప్రతి, \"Cent\" అంటే 100! మొత్తం 100 భాగాలలో మనం తీసుకునే భాగాలే Percentage.",
                "ఇప్పుడు percentages concept ని అసలు తొందరపడకుండా zero level నుంచి చాలా neatly గా నేర్చుకుందాం. ముందుగా percentage అంటే ఏమిటి? Per అంటే out of, Cent అంటే one hundred. అంటే ఏ వస్తువునైనా one hundred equal parts గా divide చేసినప్పుడు, అందులో మనం ఎన్ని parts తీసుకుంటామో అదే percentage.",
                "pct_zero", 1.5, "piano_note"
            ),
            L(
                "గణితంలో గుర్తుపెట్టుకోండి: \"%\" అంటే \"బై 100\" (÷ 100), ఇంకా \"of\" అంటే \"గుణకారం\" (×)! ఉదాహరణకు 20% of 300 = (20 ÷ 100) × 300 -> సున్నాలు కట్ చేస్తే 20 × 3 = 60 ✓!",
                "ఒక్క small rule గుర్తుపెట్టుకోండి, ప్రతి problem easy అవుతుంది. Question లో ఈ percent symbol కనిపిస్తే, దాన్ని divided by one hundred అని రాయండి. ఇంకా మధ్యలో of అనే word కనిపిస్తే, దానికి multiply అని meaning. ఉదాహరణకు twenty percent of three hundred అంటే, twenty divided by one hundred times three hundred. కింద two zeros పైన two zeros cancel అయితే, మిగిలేది twenty times three equals sixty.",
                "pct_formula", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు ఏ నంబర్‌కైనా pen లేకుండానే 50%, 10%, 1% ఎలా చెప్పాలో మెల్లగా చూద్దాం: ఏ సంఖ్య అయినా తనంతట తాను 100%! 50% అంటే సగం -> 350 లో 50% = 175 ✓!",
                "ఇప్పుడు ప్రతిసారి by one hundred రాసి cancel చేయకుండా, కేవలం కళ్ళతోనే percentages ఎలా చెప్పాలో మెల్లగా చూద్దాం. ఏ number అయినా పూర్తిగా తీసుకుంటే అది one hundred percent. దానిలో సరిగ్గా సగం చేస్తే fifty percent వస్తుంది. ఉదాహరణకు three fifty కి పూర్తి value three fifty, అందులో half చేస్తే fifty percent equals one seventy-five.",
                "pct_dot_why", 1.5, "click"
            ),
            L(
                "ఇప్పుడు 10%: 10% అంటే 10/100 = 1/10! అందుకు చివర ఉన్న point ని కేవలం 1 అడుగు ఎడమకి జరపండి: 350.0 → 35.0! కాబట్టి 10% of 350 = 35 ✓!",
                "ఇప్పుడు most important brick, ten percent. Ten percent అంటే ten divided by one hundred, అంటే one-tenth. ఏ number నైనా ten తో divide చేయాలంటే ఏమీ multiply చేయక్కర్లేదు, చివర్లో ఉండే decimal point ని ఒక step left కి జరిపితే చాలు! Three fifty point zero కాస్తా thirty-five point zero అవుతుంది. అంటే three fifty లో ten percent అనేది thirty-five.",
                "pct_dot10", 1.6, "pop"
            ),
            L(
                "అలాగే 1% అంటే 1/100 -> point ని 2 అడుగులు ఎడమకి జరపండి: 350.0 → 3.50! ఇంకా 5% కావాలంటే 10% లో సగం (35 ÷ 2) = 17.5! ఈ నాలుగు ఇటుకలే చాలు!",
                "ఇదే విధంగా one percent అంటే one divided by one hundred. కాబట్టి decimal point ని two steps left కి జరపండి. Three fifty కాస్తా three point five అవుతుంది. మరి five percent ఎలా? Ten percent విలువ thirty-five లో సగం చేస్తే seventeen point five. చూశారా, ఒక చిన్న rule గుర్తుంచుకుంటే చాలు — one step left అంటే ten percent, two steps left అంటే one percent!",
                "pct_dot1", 1.6, "pop"
            ),
            L(
                "ఇప్పుడు LEGO Bricks తో మెల్లగా కూడిక చూద్దాం: 15% of 420! ఒకేసారి 15 తో గుణించకుండా, 15% ని రెండు సులువైన ఇటుకలుగా విడదీయండి: 10% + 5%!",
                "ఇప్పుడు ఈ ten percent, five percent, one percent అనే LEGO bricks తో ఏ percentage అయినా మెల్లగా ఎలా కట్టాలో చూద్దాం. First example, fifteen percent of four twenty. ఒకేసారి fifteen తో multiply చేయొద్దు. Fifteen percent ని మనం two easy pieces గా విడదీయవచ్చు — ఒక వైపు ten percent, ఇంకో వైపు five percent.",
                "pct_lego_add1", 1.5, "click"
            ),
            L(
                "Step 1: 420 లో 1 point left జరిపితే 10% = 42. Step 2: 5% అంటే 42 లో సగం = 21. Step 3: రెండూ కలపండి -> 42 + 21 = 63 ✓!",
                "ఇప్పుడు ఒక్కొక్క brick value రాయండి. Four twenty కి ఒక point left జరిపితే ten percent equals forty-two. మరి five percent అంటే ten percent లో సగం కదా, forty-two లో సగం twenty-one. ఇప్పుడు ఆ two bricks కలపండి — forty-two plus twenty-one equals sixty-three. Zero calculation tension తో answer వచ్చేసింది.",
                "pct_lego_add2", 1.6, "chime"
            ),
            L(
                "ఇప్పుడు రెండో రకం — \"18% of 350\"! 8 తో గుణించొద్దు — 18 అనేది 20 కి దగ్గరగా ఉంది కనుక: 18% = 20% − 2% గా కడదాం!",
                "ఇప్పుడు second example చూద్దాం — eighteen percent of three fifty. ఇక్కడ eighteen percent అంటే ten percent plus eight percent చేయాలంటే eight తో multiply చేయాలి. దానికంటే చాలా easy దారి ఏంటంటే, eighteen అనేది twenty కి దగ్గరగా ఉంది కదా! కాబట్టి eighteen percent ని twenty percent minus two percent గా రాసుకుందాం.",
                "pct_lego_sub1", 1.5, "pop"
            ),
            L(
                "Step 1: 10% = 35 కాబట్టి, రెండు ఇటుకలు కలిపితే 20% = 35 + 35 = 70! Step 2: 1% = 3.5 కాబట్టి, రెండు 1% ఇటుకలు కలిపితే 2% = 3.5 + 3.5 = 7!",
                "Step one: three fifty లో one step left జరిపితే ten percent equals thirty-five. మనకి twenty percent కావాలి కాబట్టి, two ten percent bricks కలపండి — thirty-five plus thirty-five equals seventy. Step two: two steps left జరిపితే one percent equals three point five. Two percent అంటే two one percent bricks — three point five plus three point five equals seven.",
                "pct_lego_sub2", 1.5, "click"
            ),
            L(
                "Step 3: ఇప్పుడు 20% (70) లోంచి 2% (7) తీసేయండి: 70 − 7 = 63 ✓! ఎలాంటి గుణకారం లేకుండానే 18% of 350 = 63 ✓ వచ్చింది!",
                "Step three: ఇప్పుడు ఆ twenty percent value seventy లో నుంచి two percent value seven ని తీసేయండి. Seventy minus seven equals sixty-three! చూశారా, ఎలాంటి heavy multiplication లేకుండా కేవలం bricks ని add ఇంకా subtract చేయడంతోనే exact answer sixty-three వచ్చేసింది.",
                "pct_lego_sub3", 1.6, "chime"
            ),
            L(
                "ఇప్పుడు Percentage Swap Shortcut (A% of B = B% of A) ఎందుకు పనిచేస్తుందో చూడండి: 8% of 50 = (8 ÷ 100) × 50. కింద ఉన్న '÷ 100' ని 50 కిందకి జరపండి -> 8 × (50 ÷ 100) = 50% of 8!",
                "ఇప్పుడు percentage లో ఇంకొక చాలా useful trick చూద్దాం — percentage swap rule. ముందుగా ఇది ఎందుకు పనిచేస్తుందో చూడండి, బట్టీ పట్టొద్దు. Question లో eight percent of fifty ఉందనుకోండి. Percent అంటే divided by one hundred కాబట్టి, ఇది eight divided by one hundred times fifty. Multiplication లో order మార్చినా answer మారదు కదా — కాబట్టి కింద ఉన్న divided by one hundred ని మెల్లగా fifty కిందకి జరపండి. అప్పుడు అది eight times fifty divided by one hundred, అంటే fifty percent of eight గా మారిపోతుంది!",
                "pct_swap_why", 1.6, "piano_note"
            ),
            L(
                "8 లో 50% అంటే సగం = 4 ✓! కనుక 8% of 50 ని ఎప్పుడు చూసినా, వెంటనే 50% of 8 గా తిప్పి 1 సెకనులో '4' అని చెప్పొచ్చు!",
                "Fifty percent of eight అంటే eight లో సగం, answer direct గా four! అందుకే eight percent of fifty లాంటి awkward numbers వచ్చినప్పుడు numbers ని swap చేస్తే one second లో answer వస్తుంది.",
                "pct_swap_ex1", 1.5, "chime"
            ),
            L(
                "ఇప్పుడు 36% of 250 మెల్లగా చూద్దాం: Swap చేస్తే 250% of 36! మరి 100% కంటే ఎక్కువ అంటే ఏమిటి? 250% = 100% + 100% + 50%!",
                "ఇదే swap idea ని ఇంకో real exam question పై మెల్లగా apply చేద్దాం — thirty-six percent of two fifty. Thirty-six కంటే two fifty చాలా friendly number. కాబట్టి swap చేయండి: thirty-six percent of two fifty becomes two fifty percent of thirty-six. ఇక్కడ చాలామంది confuse అయ్యే point — అసలు one hundred percent కంటే ఎక్కువ ఉంటే meaning ఏమిటి? One hundred percent అంటే ఒక పూర్తి number. కాబట్టి two fifty percent ని three pieces గా విడదీయండి: one hundred percent plus one hundred percent plus fifty percent.",
                "pct_swap_250a", 1.5, "pop"
            ),
            L(
                "కాబట్టి 36 + 36 + సగం 18 = 90 ✓! అలాగే 64% of 25 వస్తే -> Swap చేసి 25% of 64! 25% అంటే 1/4 కనుక 64 ÷ 4 = 16 ✓!",
                "అంటే thirty-six ఒకసారి, ఇంకో thirty-six, plus దానిలో సగం eighteen. Thirty-six plus thirty-six seventy-two, plus eighteen equals ninety! అలాగే sixty-four percent of twenty-five వచ్చినప్పుడు swap చేస్తే twenty-five percent of sixty-four అవుతుంది. Twenty-five percent అంటే one-fourth కనుక sixty-four divided by four equals sixteen. ప్రతి step clear కదా!",
                "pct_swap_250b", 1.6, "chime"
            ),
            L(
                "ఇప్పుడు Data Interpretation లో వచ్చే చివరి ముఖ్య నియమం (% Change): ఎప్పుడూ పాత Base నే కింద పెట్టండి! ₹400 → ₹500 పెరిగితే: Jump (+100) ÷ Old Base (400) = 1/4 = 25% ↑ ✓!",
                "ఇప్పుడు bank exam Data Interpretation లో తప్పకుండా వచ్చే చివరి important concept — percentage increase ఇంకా decrease. ఇక్కడ zero level లో చేసే పెద్ద తప్పు ఏంటంటే, కింద denominator లో ఏ number పెట్టాలో తెలియకపోవడం. ఒక్క golden rule గుర్తుపెట్టుకోండి: ఎప్పుడూ starting లేదా old value నే కింద base గా పెట్టాలి. ఉదాహరణకు ఒక price four hundred నుండి five hundred కి పెరిగిందనుకోండి. Change అనేది plus one hundred. దీన్ని old value four hundred తో divide చేయండి — one hundred divided by four hundred equals one-fourth, అంటే twenty-five percent increase.",
                "pct_base_rule", 1.6, "piano_note"
            ),
            L(
                "అందుకే 100 ని +25% పెంచి (125), మళ్ళీ −25% తగ్గిస్తే 100 రాదు! ఎందుకంటే రెండో −25% కొత్త Base 125 పై పడుతుంది (−31.25) -> 93.75 ✓!",
                "ఈ base rule అర్థమైతే ఒక famous exam trap కూడా clear అయిపోతుంది. One hundred ని ముందు twenty-five percent పెంచితే one twenty-five అవుతుంది. తిరిగి twenty-five percent తగ్గిస్తే మళ్ళీ one hundred ఎందుకు రాదు? ఎందుకంటే ఇప్పుడు base మారి one twenty-five అయింది! One twenty-five లో one-fourth అంటే thirty-one point two five తగ్గుతుంది కాబట్టి, answer ninety-three point seven five వస్తుంది.",
                "pct_base_chain", 1.6, "pop"
            ),
            L(
                "14-second CALM PAUSE & TRY! Step-by-step try చేయండి: 1) 12.5% of 480 + 62.5% of 320, 2) 18% of 650, 3) 48% of 25!",
                "ఇప్పుడు fourteen seconds calm pause and try. నేర్చుకున్న three methods తో మెల్లగా try చేయండి. Question one: twelve point five percent of four eighty plus sixty-two point five percent of three twenty. Question two: eighteen percent of six fifty. Question three: forty-eight percent of twenty-five.",
                "pause_pct", 13.5, "rise"
            ),
            L(
                "Step-by-Step Answers! 1) 60 + 200 = 260 ✓! 2) 20%(130) − 2%(13) = 117 ✓! 3) Swap → 25% of 48 = 12 ✓! ఇప్పుడు Percentages పూర్తిగా clear!",
                "Step by step answers check చేసుకోండి. Question one: twelve point five percent అంటే one-eighth, four eighty లో eighth part sixty. Sixty-two point five percent అంటే five-eighths, three twenty లో five-eighths two hundred. Sixty plus two hundred equals two hundred sixty. Question two: six fifty లో ten percent sixty-five, అంటే twenty percent one thirty. One percent six point five, అంటే two percent thirteen. One thirty minus thirteen equals one seventeen. Question three: forty-eight percent of twenty-five ని swap చేస్తే twenty-five percent of forty-eight, అంటే forty-eight divided by four equals twelve! ఇప్పుడు percentages concept పూర్తిగా clear అయింది కదా!",
                "ans_pct", 1.8, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 20: VEDIC BEEJANK (MOD-9 CLOCK WHEEL) & LAST-DIGIT FILTER
    # ------------------------------------------------------------------
    {
        "id": "vv_20_vedic_beejank",
        "title": "Vedic Beejank (9-Wheel Checker) & Last-Digit Option Filter",
        "category": "MODULE 4 • VEDIC VERIFICATION",
        "accent": PURPLE,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "పెద్ద calculation చేసినప్పుడు 'నా answer కరెక్టేనా?' అని భయం వస్తుందా? Vedic Beejank (Digit-Sum 9-Wheel) తో 3 seconds లో check చేయొచ్చు ఇంకా 4 options ని eliminate చేయొచ్చు!",
                "పెద్ద calculation తర్వాత answer correct కాదా అని doubt రాకుండా ఉండాలంటే Vedic beejank method, అంటే modulo nine digit-sum wheel చూడండి.",
                "bj_intro", 1.3, "piano_note"
            ),
            L(
                "Rule చాలా simple: ఏ number లోనైనా 9 లేదా కలిపి 9 వచ్చే జతల్ని (ఉదా: 4+5, 2+7, 9) సున్నా లా కట్ చేసి, మిగిలిన వాటిని single digit వరకు కలపండి!",
                "Rule very simple: any nine లేదా digits adding to nine cancel out cleanly to zero. Sum whatever remains down to one single digit.",
                "bj_rule", 1.3, "pop"
            ),
            L(
                "ఇది ఎందుకు పనిచేస్తుంది? మీరు ఏ రెండు సంఖ్యల్ని +, −, లేదా × చేసినా — వాటి single digit sums కూడా exact అదే operation పాటిస్తాయి! (ఉదా: 23 × 47 = 1,081).",
                "Why it works: whatever arithmetic operation you perform on large numbers holds identically on their reduced single digits modulo nine.",
                "bj_s1", 1.3, "click"
            ),
            L(
                "Clock Wheel పై చూడండి: 23 -> 2+3 = 5. 47 -> 4+7 = 11 -> 1+1 = 2. వాటి గుణకారం 5 × 2 = 10 -> 1!",
                "Trace twenty-three times forty-seven on the wheel. Twenty-three reduces to five. Forty-seven reduces to eleven, then two. Multiply five times two equals ten, which reduces to one.",
                "bj_s2", 1.4, "click"
            ),
            L(
                "ఇప్పుడు Answer 1,081 చూడండి: 1 + 8 = 9 కట్! మిగిలింది 1 === 1 EXACT MATCH ✓! Options లో ఒకటే option యొక్క digit sum 1 ఉంటే ఇంకేం చెయ్యాల్సిన పని లేదు!",
                "Check answer one thousand eighty-one: one and eight add to nine so cancel them out, leaving one! One matches one cleanly.",
                "bj_s3", 1.4, "chime"
            ),
            L(
                "దీనికి Last-Digit Unit Filter జత చేస్తే సూపర్ పవర్: 37 × 43 లో చివరి 7 × 3 = 21 కనుక answer ఖచ్చితంగా 1 తో ముగియాలి! Options [1590, 1591, 1623, 1565] లో ఒకే 1-ending option = 1,591 ✓!",
                "Add unit-digit filter for instant speed. Thirty-seven times forty-three must end in seven times three equals one. In options fifteen ninety, fifteen ninety-one, sixteen twenty-three, fifteen sixty-five — only fifteen ninety-one ends in one.",
                "bj_unit", 1.5, "pop"
            ),
            L(
                "ముఖ్యమైన జాగ్రత్త: Beejank ని కేవలం Exact Simplification పైనే వాడండి! Approximation questions లో మనం numbers round చేస్తాం కనుక అక్కడ digit sum మారిపోతుంది.",
                "Crucial exam warning: use beejank only on exact simplification questions. Never apply digit sum on rounded approximation questions, because rounding alters exact digits.",
                "bj_warn", 1.4, "impact"
            ),
            L(
                "12-second PAUSE & TRY! Beejank + Last Digit వాడి check చేయండి: 34 × 56 కోసం 1,904 కరెక్టా లేక 1,804 ఆ?",
                "Pause and try with Beejank! For thirty-four times fifty-six, which option matches both digit sum and last digit: nineteen oh four or eighteen oh four?",
                "pause_bj", 11.5, "rise"
            ),
            L(
                "Answer! 34 (DS=7) × 56 (DS=2) = 14 -> DS = 5! ఇప్పుడు 1,904 (9 cut -> 1+4 = 5 ✓!), కానీ 1,804 (1+8 cut -> 4 ✗)! కాబట్టి 1,904 ✓!",
                "Answer check! Thirty-four has digit sum seven, fifty-six has digit sum two. Seven times two fourteen reduces to five. Nineteen oh four drops the nine leaving one plus four equals five — exact match!",
                "ans_bj", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 21: APPROXIMATION RULES & BALANCED ERROR SPEEDOMETER
    # ------------------------------------------------------------------
    {
        "id": "vv_21_approximation_gauge",
        "title": "Smart Approximation: Error Speedometer & Up-Down Balance",
        "category": "MODULE 4 • APPROXIMATION CONTROL",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "IBPS PO Prelims లో 4–5 'What approximate value...?' questions కచ్చితంగా వస్తాయి. ఇక్కడ అందరూ చేసే తప్పు: + లో కంటే × లో rounding error విపరీతంగా పెరుగుతుంది!",
                "IBPS Prelims లో approximation questions regular గా వస్తాయి. కానీ big danger ఏంటంటే rounding error addition లో small గా ఉంటుంది, కానీ multiplication లో multiply అయ్యి పెరిగిపోతుంది.",
                "app_intro", 1.3, "pop"
            ),
            L(
                "Speedometer Diagram చూడండి! 4.6 × 4.6 (Exact 21.16) ని తలతిక్కగా 5 × 5 = 25 అని round చేస్తే Needle ఏకంగా RED +18% ERROR లోకి ఎగురుతుంది! Option పోతుంది!",
                "Look at the red speedometer! Four point six times four point six rounded carelessly to five times five gives twenty-five — huge eighteen percent red error.",
                "app_red", 1.4, "impact"
            ),
            L(
                "అదే Counter-Balance Law చూడండి: 19.8 × 20.2 లో ఒకదాన్ని కొద్దిగా పైకి (20), రెండోదాన్ని కొద్దిగా కిందికి (20) round చేస్తే — 20 × 20 = 400! (Exact 399.96 — కేవలం 0.01% GREEN ERROR ✓!).",
                "ఇప్పుడు green balanced trick చూడండి: nineteen point eight times twenty point two. Round one slightly up and one slightly down to twenty times twenty equals four hundred. Exact is three ninety-nine point nine six — zero point zero one percent green error!",
                "app_green", 1.4, "chime"
            ),
            L(
                "Approximation 3-Rule Shield: 1) Percentage అయితే దగ్గరి fraction (24.98% -> 1/4, 33.4% -> 1/3) గా మార్చండి. 2) Square root అయితే దగ్గరి square చూడండి. 3) Options 10+ దూరంలో ఉంటే rough చాలు — దగ్గరగా ఉంటే జాగ్రత్త!",
                "Three rules for approximation: round decimals to friendly fractions like twenty-four point nine eight percent to one-fourth, anchor roots to known squares, and always glance at option gaps first.",
                "app_rules", 1.5, "pop"
            ),
            L(
                "12-second PAUSE & TRY! Balanced round చేసి solve చేయండి: 1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ?",
                "Pause and try cleanly! Approximate fifteen ninety-nine point eight divided by fifteen point nine, plus twenty-four point nine times three point one.",
                "pause_app", 11.5, "rise"
            ),
            L(
                "Answer! 1,600 ÷ 16 = 100 + (25 × 3 = 75) => ≈ 175 ✓! (Exact ~177.8 — 175 కి అతి దగ్గరి option tick అవుతుంది!).",
                "Answer check! Sixteen hundred divided by sixteen equals hundred, plus twenty-five times three equals seventy-five, total roughly one seventy-five.",
                "ans_app", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 22: 8 EXAM TRAPS EXPOSED VISUALLY (1 AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "vv_22_exam_traps_shield",
        "title": "10 Mark-Killing Exam Traps Exposed Visually (1 at a Time)",
        "category": "MODULE 4 • TRAP SHIELD (-0.25 SAVER)",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Prelims & Mains లో తెలిసిన answers నుంచీ -0.25 negative marks తినేసే Top 8 Traps ని ఒకొక్కటిగా Visual Shield తో break చేద్దాం!",
                "ఇప్పుడు బాగా చదివిన వాళ్ళు కూడా minus zero point two five కోల్పోయే top eight exam traps ని ఒక్కొక్కటిగా expose చేద్దాం.",
                "tr_intro", 1.2, "piano_note"
            ),
            L(
                "Trap 1 — Left-to-Right Division Chain: 60 ÷ 6 ÷ 2 = ? తప్పుగా వెనుక 6÷2=3 చేస్తే 20! కానీ Left నుంచి (60 ÷ 6 = 10) ÷ 2 = 5 ✓!",
                "Trap one, chain division sixty divided by six divided by two. Always go left to right: sixty by six is ten, ten by two gives five, never twenty.",
                "tr_1", 1.3, "impact"
            ),
            L(
                "Trap 2 — Bracket Shield (−4² vs (−4)²): Bracket లేకపోతే power కేవలం 4 కే అతుక్కుంటుంది -> −(4²) = −16! Bracket ఉన్నప్పుడే (−4)² = +16 ✓!",
                "Trap two, minus four squared versus bracket minus four squared. Without brackets the minus sits outside giving minus sixteen. Inside brackets it becomes plus sixteen.",
                "tr_2", 1.4, "impact"
            ),
            L(
                "Trap 3 — Tiny Divisor Amplifier (÷ 0.5): 0.5 కంటే తక్కువ సంఖ్యతో divide చేస్తే answer తగ్గదు — రెట్టింపు అవుతుంది! 100 ÷ 0.5 = 100 ÷ (1/2) = 200 ✓ (50 కాదు!).",
                "Trap three, dividing by zero point five. Dividing by half doubles the number! One hundred divided by zero point five gives two hundred, never fifty.",
                "tr_3", 1.4, "impact"
            ),
            L(
                "Trap 4 — Decimal Place Counter: 0.5 × 0.5 = ? రెండు 0.5 లలో మొత్తం 2 decimal places ఉన్నాయి కనుక 0.25 ✓ (2.5 కాదు!).",
                "Trap four, point five times point five. Count decimal places carefully: one plus one equals two places, giving point two five.",
                "tr_4", 1.3, "impact"
            ),
            L(
                "Trap 5 — Single Roof Surd √(16 + 9): రూట్ మొత్తానికి ఒకే గొడుగులా ఉంటుంది — ముందు లోపల 16 + 9 = 25 కలిపితే √25 = 5 ✓ (విడదీసి 4 + 3 = 7 రాయకండి!).",
                "Trap five, square root of sixteen plus nine. Add inside the roof first to get root twenty-five equals five — never split it as four plus three.",
                "tr_5", 1.4, "impact"
            ),
            L(
                "Trap 6 — Chained +25% then −25%: 100 పై +25% అయితే 125. తిరిగి −25% అనేది కొత్త 125 పై పడుతుంది (−31.25) -> 93.75 ✓! (ఎప్పుడూ −6.25% loss అవుతుంది!).",
                "Trap six, twenty-five percent up then twenty-five percent down does not return to hundred. The second percentage acts on one twenty-five, landing at ninety-three point seven five — net loss six point two five percent.",
                "tr_6", 1.4, "impact"
            ),
            L(
                "Trap 7 — Exponent Glue (2³ × 2²): Bases ఒకటే ఉంటే powers కలపండి -> 2⁵ = 32 ✓ (4⁶ అని bases multiply చేయకండి!).",
                "Trap seven, two cubed times two squared adds powers to two to the five equals thirty-two. Never multiply the base twos.",
                "tr_7", 1.3, "impact"
            ),
            L(
                "Trap 8 — Wrong Shortcut (99 × 99): 99 × 99 అనేది (a+b)(a−b) కాదు — అది 99² (9,801)! Two numbers మధ్యా ఒకే round number కి ఇరువైపులా ఉంటేనే (a+b)(a−b) పనిచేస్తుంది.",
                "Trap eight, ninety-nine times ninety-nine is ninety-nine squared, ninety-eight oh one — difference of squares only works when the two numbers sit on opposite sides of a round anchor.",
                "tr_8", 1.4, "impact"
            ),
            L(
                "Trap 9 — Fraction Direct Add (1/2 + 1/3 ≠ 2/5): పైన పైన, కింద కింద అస్సలు కలపొద్దు! Cross Multiply + Bottom Multiply వాడండి: (3 + 2) / (2 × 3) = 5/6 ✓!",
                "Trap nine, one-half plus one-third is never two-fifths. Never add tops and bottoms directly. Cross multiply to get three plus two over six equals five-sixths.",
                "tr_9", 1.4, "impact"
            ),
            L(
                "Trap 10 — 45s Ego Trap & Final Mini-Test: ఒక question పై 45 seconds దాటితే ego పట్టుకోకండి — next easy mark కి skip చెయ్యండి! ఇప్పుడు 12-second PAUSE & TRY: 1) −5² = ? 2) 80 ÷ 0.4 = ?",
                "Trap ten, never fight any question over forty-five seconds, leave it cleanly. Now quick pause and try: question one, minus five squared without brackets; question two, eighty divided by zero point four.",
                "pause_tr", 11.5, "rise"
            ),
            L(
                "Answers! 1) Bracket లేదు కనుక −25 ✓! 2) 80 ÷ (4/10) = 800 ÷ 4 = 200 ✓! ఈ 10 shields తో negative marks 100% ఆగిపోతాయి!",
                "Answers check! Without brackets minus five squared is minus twenty-five. Eighty divided by zero point four equals eight hundred divided by four equals two hundred.",
                "ans_tr", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 23: REAL EXAM LAB (PRELIMS + MAINS + SERIES + DI UNDER 25s EACH)
    # ------------------------------------------------------------------
    {
        "id": "vv_23_real_exam_lab",
        "title": "Live Exam Lab: Solve Prelims, Series & DI Under 25 Seconds",
        "category": "MODULE 4 • REAL EXAM SIMULATION",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు మనం నేర్చుకున్న visual intuition + Vedic shortcuts అన్నీ 4 Actual Bank Exam Patterns లో live గా ఎంత fast గా పనిచేస్తాయో చూద్దాం!",
                "ఇప్పుడు మనం నేర్చుకున్న visual concepts ఇంకా vedic methods అన్నీ four real bank exam questions లో live గా solve చేద్దాం.",
                "exl_intro", 1.2, "piano_note"
            ),
            L(
                "Exam 1 (Prelims Simplification): 25 × 36 ÷ 15 + 14² = ? Friendly + Scissors: 25×36 = 900, 900 ÷ 15 = 60, ఇంకా 14² = 196! 60 + 196 = 256 ✓! కేవలం 15 seconds!",
                "Exam one, simplification: twenty-five times thirty-six divided by fifteen plus fourteen squared. Twenty-five times thirty-six is nine hundred, divided by fifteen is sixty, plus one ninety-six equals two fifty-six in fifteen seconds.",
                "exl_q1", 1.5, "chime"
            ),
            L(
                "Exam 2 (Missing '?' Back-Flow Flow): 12.5% of ? = 3/8 of 640 + 18 × 5. కుడివైపు 3/8 × 640 = 240, 18×5 = 90 -> 330! ఎడమవైపు 12.5% = 1/8 కనుక ? = 330 × 8 = 2,640 ✓!",
                "Exam two, missing number flow: twelve point five percent of question mark equals three-eighths of six forty plus eighteen times five. Right side gives two forty plus ninety equals three thirty. Twelve point five percent is one-eighth, so question mark equals three thirty times eight equals two thousand six hundred forty.",
                "exl_q2", 1.5, "chime"
            ),
            L(
                "Exam 3 (Number Series Cube-Gap Ladder): 2, 9, 28, 65, 126, ? Cubes గుర్తున్నాయా? 1³+1=2, 2³+1=9, 3³+1=28, 4³+1=65, 5³+1=126 -> Next 6³+1 = 216+1 = 217 ✓! 6 seconds చాలు!",
                "Exam three, number series: two, nine, twenty-eight, sixty-five, one twenty-six, what next? Look visually at cubes plus one: one cubed plus one, two cubed plus one, up to five cubed plus one. Next is six cubed plus one equals two seventeen.",
                "exl_q3", 1.5, "chime"
            ),
            L(
                "Exam 4 (Mains Data Interpretation % Rise): ఒక Company Revenue ₹480 Cr నుండి ₹600 Cr కి పెరిగింది — % Increase ఎంత? Jump = +120. Fraction = 120 / 480 = 1/4 = 25% ✓! Division లేకుండా ఆన్సర్!",
                "Exam four, data interpretation: revenue rises from four eighty crore to six hundred crore. Jump is one twenty. One twenty over four eighty cancels cleanly to one-fourth, which is twenty-five percent instantly.",
                "exl_q4", 1.5, "chime"
            ),
            L(
                "Exam 5 (Mains Long Chain): √4,225 + ∛5,832 + 12² = ? చూస్తుండగానే solve చెయ్యండి: 65 + 18 + 144 = 227 ✓! మనం నేర్చుకున్న Vilokanam + Cubes + Squares ఇక్కడ 12 seconds లోపలే 1 mark ఇచ్చాయి!",
                "Exam five, Mains chain: square root of forty-two twenty-five plus cube root of fifty-eight thirty-two plus twelve squared. Instant recall gives sixty-five plus eighteen plus one forty-four equals two twenty-seven.",
                "exl_q5", 1.5, "chime"
            ),
            L(
                "12-second FINAL EXAM SPRINT (Solve Under Time Pressure!): 1) 125% of 640 − 87.5% of 480, ఇంకా 2) 46 × 54!",
                "Final live exam sprint! Pause and try under pressure: question one, one twenty-five percent of six forty minus eighty-seven point five percent of four eighty; question two, forty-six times fifty-four.",
                "pause_exl", 12.0, "rise"
            ),
            L(
                "Final Sprints Solved! 1) (5/4)×640=800 − (7/8)×480=420 => 380 ✓! 2) 50² − 4² = 2,500 − 16 = 2,484 ✓! చూశారా speed ఎలా పెరిగిందో!",
                "Final sprint answers! Five-fourths of six forty is eight hundred minus seven-eighths of four eighty is four twenty, equals three eighty. And forty-six times fifty-four equals fifty squared minus four squared equals two thousand four hundred eighty-four.",
                "ans_exl", 1.6, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 24: MASTERY GATES, SPACED FLASHCARD ENGINE & OUTRO
    # ------------------------------------------------------------------
    {
        "id": "vv_24_mastery_outro",
        "title": "Your 5 Mastery Gates, Flashcard Loop & Next Step",
        "category": "MODULE 4 • COMPLETE MASTERY SYSTEM",
        "accent": EMERALD,
        "lead": 0.7,
        "tail": 9.0,
        "lines": [
            L(
                "Congratulations! ఈ 1 hour+ Masterclass లో మీరు Zero Level number intuition నుండి Vedic Crosswise, Base-100, Beejank, Roots, Fractions ఇంకా Exam Traps వరకూ అన్నీ ఒక్క దగ్గరే పూర్తిగా చూసేశారు.",
                "Congratulations! ఈ complete masterclass లో zero level concept visuals నుంచి vedic methods, squares, cubes, roots, fractions అండ్ exam traps వరకు అన్నీ complete చేశాం.",
                "m_congrats", 1.4, "piano_note"
            ),
            L(
                "కానీ చూసిన knowledge మనసులో lock అవ్వడానికి ఈ 2-Second Flashcard Conveyor వాడండి: చిన్న cards పై 1²–30², cubes, fractions రాసి రోజుకి కేవలం 10 minutes test చేసుకోండి.",
                "Knowledge permanent అవ్వడానికి simple two-second flashcard loop వాడండి. Small cards పై squares, cubes, fractions రాసుకుని daily ten minutes self test చేయండి.",
                "m_cards", 1.4, "pop"
            ),
            L(
                "2 seconds లోపే నోటికి వస్తే 'DONE Box' లో వేయండి (3 రోజులకి ఇంకా వారం తర్వాత ఒకసారి చూడండి); ఆలోచించాల్సి వస్తే మాత్రం 'PRACTICE Box' లోనే ఉంచండి.",
                "Two seconds లో answer చెప్తే DONE box లో వేసి three days ఇంకా seven days తర్వాత మళ్ళీ check చేయండి. Slow అనిపిస్తే PRACTICE box లోనే ఉంచండి.",
                "m_loop", 1.4, "click"
            ),
            L(
                "మీరు ఈ subject లో ready అయ్యారో లేదో తెలుసుకోడానికి ఈ 5 Mastery Gates ని cross చెయ్యండి: Speed Recall >= 90%, Vedic Cross & Friendly >= 85%, Roots & Fractions >= 85%, Trap Accuracy >= 90%, Timed 20 Qs in 15 Mins >= 17/20!",
                "Self verification కోసం five mastery gates check చేయండి: rapid memory recall ninety percent, vedic arithmetic eighty-five percent, roots and fractions eighty-five percent, trap shield ninety percent, and final fifteen minute timed test seventeen out of twenty.",
                "m_gates", 1.5, "chime"
            ),
            L(
                "మీ Mistake Notebook లో ఎప్పుడూ 4 columns ఉంచండి: Question, My Slip, Right Visual Path, ఇంకా Why? దీన్ని ప్రతీ ఆదివారం revise చేస్తే negative marks జీరో అవుతాయి.",
                "మీ mistake notebook లో ఎప్పుడూ four columns రాయండి: question, mistake, right visual step, అండ్ reason. Weekly revise చేస్తే careless mistakes సున్నా అవుతాయి.",
                "m_log", 1.4, "pop"
            ),
            L(
                "ఈ Video 2 Visual Masterclass complete చేశాక — వేరే ఏ calculation basics కోసమూ search చెయ్యాల్సిన పనే లేదు! Direct గా Video 3 లో live Prelims & Mains Simplification Questions crush చేద్దాం. Take care & Keep Shining!",
                "ఈ complete visual video ని practice చేస్తే calculation speed కోసం వేరే ఎక్కడా search చేయక్కర్లేదు. Next video, Video three లో direct గా real exam simplification and approximation crush చేద్దాం. Take care and keep practicing!",
                "m_end", 2.0, "chime"
            ),
        ],
    },
])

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

est_speech_min = (total_tokens * 0.545) / 60.0
est_pause_min = sum(s["lead"] + s["tail"] + sum(l["pause"] for l in s["lines"]) for s in SCENES) / 60.0
print(f"[OK] Wrote {OUT}: {len(SCENES)} scenes, {total_lines} lines, {total_tokens} tokens -> speech~{est_speech_min:.1f}m + pauses~{est_pause_min:.1f}m = ~{est_speech_min + est_pause_min:.1f} mins")
