"""Generates src/IBPSVideo3/script.json (24 progressive beginner-friendly scenes, >50 mins).

Design guarantees:
1. Concept-first ("What is What" + "Why It Works") before any worked trace in every topic.
2. Strictly 1 step per voice line cue so screens reveal step by step cleanly without clutter.
3. Natural everyday Telugu + English mixed speech; ALL numbers & symbols in TTS in English only.
4. Subtitles ("sub") display numeric digits & symbols cleanly.
5. Target full video duration strictly > 50 minutes (aiming ~54-58 mins).
"""
import json
import os
import re

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "IBPSVideo3", "script.json")

TEAL = "#0D9488"
GOLD = "#D97706"


def L(sub, tts, cue, pause=1.05, sfx=None):
    obj = {"sub": sub, "tts": tts, "cue": cue, "pause": pause}
    if sfx:
        obj["sfx"] = sfx
    return obj


SCENES = [
    # ------------------------------------------------------------------
    # SCENE 1: OPENING, RECALL & WHAT IS SIMPLIFICATION VS APPROXIMATION
    # ------------------------------------------------------------------
    {
        "id": "v3_01_opening",
        "title": "Simplification & Approximation: Complete Beginner Intro",
        "category": "MODULE 3A • WELCOME & BASICS",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.8,
        "lines": [
            L(
                "Welcome back everyone! Video 3 start చేసే ముందు Video 2 నుండి 3 small memory checks చేద్దాం — కంగారు అస్సలు లేదు, ప్రశాంతంగా answer ఆలోచించండి.",
                "Welcome back everyone. Video three start చేసే ముందు, Video two నుండి three quick recall checks చేద్దాం. కంగారు పడకుండా cool గా ఆలోచించండి.",
                "recall_q1", 1.3, "piano_note"
            ),
            L(
                "Question 1: 17² value ఎంత? Answer: 17 × 17 = 289! ఇది tip of the tongue మీద ఉండాలి.",
                "First question: seventeen squared ఎంత? Answer two hundred eighty-nine. ఇది మీకు చూసిన వెంటనే గుర్తుకు రావాలి.",
                "recall_a1", 1.2, "chime"
            ),
            L(
                "Question 2: 3/8 అనే fraction ని percentage లో చెప్తే ఎంత? Answer: 1/8 అంటే 12.5%, కాబట్టి 3/8 = 37.5%!",
                "Second question: three eighths fraction percentage లో ఎంత? One eighth అంటే twelve point five percent కాబట్టి, three eighths equals thirty-seven point five percent.",
                "recall_a2", 1.2, "chime"
            ),
            L(
                "Question 3: ఏదైనా number ని ×25 త్వరగా ఎలా చేయాలి? Answer: ×100 చేసి ÷4 చేయడం — ఎందుకంటే 25 = 100 ÷ 4!",
                "Third question: times twenty-five shortcut ఏంటి? Simple, multiply by a hundred and divide by four, ఎందుకంటే twenty-five అంటే one hundred divided by four.",
                "recall_a3", 1.2, "chime"
            ),
            L(
                "ఇప్పుడు అసలు concept: అసలు 'Simplification' అంటే ఏంటి, 'Approximation' అంటే ఏంటి? Beginners చాలా మంది ఈ పేరులోనే confuse అవుతారు.",
                "ఇప్పుడు అసలు meaning చూద్దాం. Simplification అంటే ఏంటి, అండ్ Approximation అంటే ఏంటి? ముందు clarity తెచ్చుకుందాం.",
                "what_is_1", 1.1, "pop"
            ),
            L(
                "Simplification అంటే ఒక పొడవైన expression కి exact 100% correct single answer కనుక్కోవడం — ఇక్కడ round చేయకూడదు, exact value నే రావాలి.",
                "Simplification అంటే ఒక long expression ని rules ప్రకారం solve చేసి exact single number తెచ్చుకోవడం. ఇక్కడ rounding అస్సలు చేయకూడదు.",
                "what_is_1", 1.2
            ),
            L(
                "Approximation అంటే options దూరంగా ఉండి question లో 'approximate value' అని అడిగినప్పుడు, దగ్గరి friendly numbers తో fast గా close answer పట్టడం!",
                "Approximation అంటే question లో approximate value అని అడిగినప్పుడు, ugly decimals ని friendly numbers గా మార్చి దగ్గరి option పట్టడం.",
                "what_is_2", 1.3, "click"
            ),
            L(
                "Prelims లో ఇవి fast easy marks ఇస్తాయి, Mains లో కూడా longer chains వస్తాయి. మీ exam ముందు recent 2–3 shift papers check చేసి current trend చూడండి.",
                "Prelims లో ఇవి fastest marks block లా వస్తాయి, Mains లో కూడా long chains వస్తాయి. Exam ముందు recent two or three shift papers check చేసి speed practice చేయండి.",
                "what_is_2", 1.2
            ),
            L(
                "మనం ఈ video ని భయం లేకుండా 3 clean parts లో చదువుదాం — Part 3A: Exact Simplification (basics నుండి exam level వరకు).",
                "ఈ complete video ని మనం three clean parts లో step by step నేర్చుకుందాం. Part three A లో exact simplification basics నుండి exam level వరకు చూస్తాం.",
                "roadmap_1", 1.0, "click"
            ),
            L(
                "Part 3B: Approximation — ugly decimals చూసి భయపడకుండా error control తో 25 seconds లో solve చేసే rules.",
                "Part three B లో approximation rounding rules ఇంకా error control నేర్చుకుంటాం.",
                "roadmap_2", 1.0, "click"
            ),
            L(
                "Part 3C: Mains level — Fractional powers, Surds, Long Chains, 2-step missing numbers, ఇంకా 10 deadly traps!",
                "Part three C లో Mains level fractional powers, surds, long chains, two-step missing numbers, అండ్ ten traps cover చేస్తాం.",
                "roadmap_3", 1.1, "click"
            ),
            L(
                "ప్రతి topic ని మనం 4 steps లో వెళ్తాం: Step 1 Concept అంటే ఏంటి? Step 2 అది ఎందుకు పని చేస్తుంది? Step 3 మీరు 15s లో try చేయండి. Step 4 Real exam link!",
                "ప్రతి topic ని four patient steps లో నేర్చుకుందాం. First concept, second why it works, third fifteen-second pause and try, అండ్ fourth real exam link. Let us begin slowly and clearly.",
                "loop", 1.3, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 2: THE 4-STEP METHOD (WHAT IS SIMPLIFICATION + STEP BY STEP)
    # ------------------------------------------------------------------
    {
        "id": "v3_02_four_step_method",
        "title": "The 4-Step Method: Scan, Group, Cancel & Calculate",
        "category": "MODULE 3A • CORE WORKFLOW",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక fundamental rule: ఎంత పెద్ద question కనిపించినా pen పెట్టి వరుసగా multiply చేయడం start చేయకండి!",
                "ముందు ఒక fundamental rule గుర్తుంచుకోండి. పెద్ద question కనిపించగానే వెంటనే వరుసగా multiply చేయడం start చేయకండి.",
                "what_is", 1.0
            ),
            L(
                "ఎందుకంటే normal student 125 × 16 × 5 ని వరుసగా multiply చేసి time waste చేస్తాడు, smart student మాత్రం 4-step workflow తో mental గా 3 seconds లో చేస్తాడు.",
                "Normal గా చేస్తే time ఎక్కువ పడుతుంది అండ్ calculation slips అవుతాయి. అదే four-step workflow వాడితే mental గా seconds లో solve అవుతుంది.",
                "what_is", 1.1
            ),
            L(
                "Step 1 — SCAN: ముందు ఆ line మొత్తం కళ్ళతో చదివి 25, 100, 1,000, squares లేదా సులభంగా కట్ అయ్యే pairs ఎక్కడ ఉన్నాయో వెతకండి.",
                "Step one: Scan. Solve చేసే ముందే line మొత్తం చూసి twenty-five, hundred, thousand, లేదా easy గా cancel అయ్యే pairs ఎక్కడ ఉన్నాయో చూడండి.",
                "step_1", 1.2, "click"
            ),
            L(
                "Step 2 — GROUP: Multiply లో order మార్చినా answer మారదు (a×b = b×a)! కాబట్టి zeroes ఇచ్చే friendly partners ని దగ్గరికి తెచ్చుకోండి.",
                "Step two: Group. Multiplication లో order మార్చినా answer మారదు. కాబట్టి zero ends ఇచ్చే partners ని pair చేయండి.",
                "step_2", 1.2, "click"
            ),
            L(
                "Step 3 — CANCEL: Fraction లేదా division కనిపిస్తే multiply చేసే ముందే numbers ని చిన్నగా cancel చేయండి.",
                "Step three: Cancel. Multiply చేసి number ని పెద్దది చేయకుండా, ముందే common numbers తో cancel చేసి చిన్నది చేయండి.",
                "step_3", 1.2, "click"
            ),
            L(
                "Step 4 — CALCULATE: ఇప్పుడు మిగిలిన చిన్న tiny numbers ని BODMAS order లో — division/multiplication left-to-right, తర్వాత add/subtract — clean గా finish చేయండి!",
                "Step four: Calculate. చివరలో మిగిలిన small numbers ని B O D M A S rule ప్రకారం left to right finish చేయండి.",
                "step_4", 1.3, "click"
            ),
            L(
                "ఇప్పుడు Example 1 ఒకటి మాత్రమే screen పై తీసుకుందాం: 125 × 16 × 5 = ? దీనిని step by step ఎలా చేయాలో చూడండి.",
                "ఇప్పుడు Example one ఒక్కటే screen పై చూద్దాం: one twenty-five times sixteen times five.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Scan చేయండి: 125 కనిపించింది. Video 2 నుండి మీకు తెలుసు 125 × 8 = 1,000! మరి 8 ఎక్కడి నుండి వస్తుంది? 16 ని 8 × 2 గా split చేయొచ్చు.",
                "Step one Scan: one twenty-five కి eight partner కావాలి. Sixteen లో eight ఉంది కాబట్టి sixteen ని eight times two గా split చేయండి.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "ఇప్పుడు Group చేయండి: (125 × 8) ఒక pair, మిగిలిన (2 × 5) ఇంకో pair. 125 × 8 = 1,000, ఇంకా 2 × 5 = 10.",
                "Step two Group: one twenty-five times eight equals one thousand, అండ్ two times five equals ten.",
                "ex1_s2", 1.2, "click"
            ),
            L(
                "చివరి Calculate step: 1,000 × 10 = 10,000! ఒక్క rough multiplication లేకుండా mental గా perfect answer వచ్చింది.",
                "Final step Calculate: one thousand times ten equals ten thousand. ఒక్క rough calculation లేకుండా వచ్చింది.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Example 2 చూద్దాం — Cancel First rule: (84 × 45) ÷ (63 × 15) = ? పెద్ద numbers చూసి అస్సలు భయపడకండి.",
                "ఇప్పుడు Example two చూద్దాం: eighty-four times forty-five divided by sixty-three times fifteen.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "ముందు 84 × 45 అస్సలు multiply చేయకండి! Vertically compare చేయండి: 84 ఇంకా 63 రెండూ 21 table లో పోతాయి -> 84÷21 = 4, 63÷21 = 3. అలాగే 45 ÷ 15 = 3!",
                "ముందు eighty-four ఇంకా sixty-three ని twenty-one table తో cancel చేస్తే four thirds వస్తుంది. Forty-five divided by fifteen directly three అవుతుంది.",
                "ex2_s1", 1.3, "click"
            ),
            L(
                "ఇప్పుడు చూడండి: (4 / 3) × 3 మిగిలింది! Top 3 ఇంకా bottom 3 cancel అయితే final answer = 4! ఎంత neat గా అయిపోయిందో చూడండి.",
                "ఇప్పుడు four thirds times three లో three ఇంకా three cancel అయి, final answer four వస్తుంది.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Example 3 — Bonus Divide-First Rule: 36 × 25 ÷ 9. ఇక్కడ 36, 9 తో exact గా divide అవుతుంది. కాబట్టి ముందు (36 ÷ 9) = 4 చేయండి.",
                "Example three: thirty-six times twenty-five divided by nine. ముందు thirty-six divided by nine చేస్తే four వస్తుంది.",
                "ex3_s1", 1.2, "click"
            ),
            L(
                "ఇప్పుడు 4 × 25 = 100! అదే మీరు ముందు 36 × 25 = 900 చేసి ÷9 చేసినా 100 వస్తుంది, కానీ divide first చేస్తే number చిన్నది అయ్యి speed పెరుగుతుంది.",
                "Four times twenty-five equals one hundred. ముందు divide చేయడం వల్ల numbers ఎప్పుడూ small గా ఉంటాయి.",
                "ex3_ans", 1.2, "chime"
            ),
            L(
                "Exam Level Example 4 చూడండి: (25 × 48) ÷ 30 + 19² = ? ఇది Level 2 standard Prelims pattern.",
                "ఇప్పుడు exam level Example four చూద్దాం: twenty-five times forty-eight divided by thirty, plus nineteen squared.",
                "ex4_q", 1.1, "pop"
            ),
            L(
                "Step 1 Block: (25 × 48) ÷ 30 లో 6 తో cancel చేస్తే 48/30 = 8/5, మళ్ళీ 25/5 = 5 -> 5 × 8 = 40! (లేదా 1,200 ÷ 30 = 40). ఇంకా 19² = 361.",
                "First block: twenty-five times forty-eight, twelve hundred divided by thirty equals forty. ఇంకా nineteen squared three sixty-one.",
                "ex4_s1", 1.3, "click"
            ),
            L(
                "Step 2 Add: 40 + 361 = 401! 4 seconds లో complete అయింది.",
                "Next step add: forty plus three sixty-one equals four hundred one.",
                "ex4_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు మీ turn! 15-second PAUSE & TRY: మీ notebook లో ఈ 2 questions solve చేయండి — 1) 125 × 16 × 5,  2) 36 × 25 ÷ 9.",
                "Pause and try. Fifteen seconds లో ఈ two questions మీ notebook లో solve చేయండి. First, one twenty-five times sixteen times five. Second, thirty-six times twenty-five divided by nine.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Time up! First question solve చేద్దాం: (125 × 8) × (2 × 5) = 1,000 × 10 = 10,000 ✓!",
                "Time up. First answer: one twenty-five times eight thousand, times ten equals ten thousand.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Second question solve చేద్దాం: Divide first -> (36 ÷ 9) × 25 = 4 × 25 = 100 ✓! మీకు రెండూ correct గా వస్తే next topic కి ready.",
                "Second answer: thirty-six divided by nine equals four, times twenty-five equals one hundred.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 3: PERCENTAGES & FRACTIONS (CONCEPT -> GROUPS -> 1 BY 1 TRACES)
    # ------------------------------------------------------------------
    {
        "id": "v3_03_percent_fractions",
        "title": "Percentages & Fractions: What % Means & Why Swapping Works",
        "category": "MODULE 3A • FRIENDLY FRACTIONS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు ఒక beginner question: అసలు Percentage (%) అంటే ఏంటి, 'of' అంటే ఏంటి, ఇంకా 12.5% ని 1/8 అని ఎందుకు రాస్తాం?",
                "ముందు అసలు percent అంటే ఏంటి, word 'of' అంటే ఏంటి, అండ్ twelve point five percent ని one eighth అని ఎందుకు అంటామో basic నుండి చూద్దాం.",
                "concept_pct", 1.1
            ),
            L(
                "'Percent' అంటే 'per 100' (ప్రతి 100 కి అని అర్థం) — కాబట్టి X% = X ÷ 100! ఉదాహరణకు 12.5% = 12.5 ÷ 100. 100 ని 12.5 తో divide చేస్తే 8 వస్తుంది -> అందుకే 12.5% = 1/8!",
                "Percent అంటే per hundred, అంటే divided by one hundred. Twelve point five divided by one hundred simplify చేస్తే exact గా one eighth వస్తుంది.",
                "concept_pct", 1.2, "click"
            ),
            L(
                "అలాగే exam లో 'of' కనిపిస్తే దాని meaning కేవలం Multiply (×)! ఇంకొక golden rule: Fraction వచ్చాక ముందు Divide చేసి, ఆ తర్వాత Multiply చేయండి — అప్పుడు numbers చిన్నగా ఉంటాయి.",
                "Word 'of' అంటే multiply. ముఖ్యమైన rule ఏంటంటే ముందు denominator తో divide చేసి తర్వాత multiply చేయండి.",
                "concept_rule", 1.3, "pop"
            ),
            L(
                "ఇప్పుడు ఈ table ని కళ్ళు మూసుకుని ఒకేసారి బట్టీ పట్టకండి — 3 small groups గా అర్థం చేసుకుందాం. Group 1 (Halves & Quarters): 25% = 1/4, 50% = 1/2, 125% = 5/4 (100% + 25%).",
                "Table ని three simple groups లో చూద్దాం. Group one: twenty-five percent is one fourth, fifty percent is half, one twenty-five percent is five fourths.",
                "tbl_1", 1.2, "click"
            ),
            L(
                "Group 2 (Thirds & Sixths — ÷3 family): 33⅓% = 1/3, దాని double 66⅔% = 2/3, దాని half 16⅔% = 1/6, మళ్ళీ 1/6 లో half 8⅓% = 1/12!",
                "Group two, thirds and sixths family: thirty-three and one-third percent is one third, sixty-six and two-thirds is two thirds, sixteen and two-thirds is one sixth, eight and one-third is one twelfth.",
                "tbl_2", 1.3, "click"
            ),
            L(
                "Group 3 (Eighths — 12.5% family): 12.5% = 1/8. దీనికి 3, 5, 7 times వేస్తే: 37.5% = 3/8, 62.5% = 5/8, 87.5% = 7/8!",
                "Group three, eighths family: twelve point five is one eighth. Thirty-seven point five is three eighths. Sixty-two point five is five eighths. Eighty-seven point five is seven eighths.",
                "tbl_3", 1.3, "pop"
            ),
            L(
                "ఇప్పుడు Worked Example 1 screen పై ఒక్కటే చూద్దాం: 45% of 360 + 25% of 880 = ?",
                "ఇప్పుడు Example one ఒక్కటే చూద్దాం: forty-five percent of three sixty plus twenty-five percent of eight eighty.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Fractions లోకి మార్చండి: 45% = 45/100 = 9/20. ఇంకా 25% = 1/4. కాబట్టి (9/20 × 360) + (1/4 × 880).",
                "Step one, percentages ని fractions గా రాయండి: forty-five percent equals nine twentieths, అండ్ twenty-five percent equals one fourth.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "Step 2 — Divide First! 360 ÷ 20 = 18 (అంటే 18 × 9 = 162). అలాగే 880 ÷ 4 = 220.",
                "Step two, divide first. Three sixty divided by twenty is eighteen, eighteen times nine one sixty-two. Eight eighty divided by four is two twenty.",
                "ex1_s2", 1.2, "click"
            ),
            L(
                "Step 3 — Add: 162 + 220 = 382 ✓! చిన్న numbers తో mistake chance zero.",
                "Final step add: one sixty-two plus two twenty equals three eighty-two.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Example 2 చూద్దాం (Large Percentages): 125% of 640 − 87.5% of 480 = ?",
                "Example two: one twenty-five percent of six forty minus eighty-seven point five percent of four eighty.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Friendly fractions పెట్టండి: 125% = 5/4 (అంటే 100% + 25%). ఇంకా 87.5% = 7/8. సో (5/4 × 640) − (7/8 × 480).",
                "Step one: one twenty-five percent is five fourths, అండ్ eighty-seven point five percent is seven eighths.",
                "ex2_s1", 1.2, "click"
            ),
            L(
                "Step 2 — Divide First! 640 ÷ 4 = 160 -> 160 × 5 = 800. ఇంకా 480 ÷ 8 = 60 -> 60 × 7 = 420.",
                "Step two, divide first: six forty divided by four one sixty, times five equals eight hundred. Four eighty divided by eight sixty, times seven equals four twenty.",
                "ex2_s2", 1.2, "click"
            ),
            L(
                "Step 3 — Subtract: 800 − 420 = 380 ✓! చూశారా, ఎంత cleanly వచ్చిందో!",
                "Step three, subtract: eight hundred minus four twenty equals three eighty.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Example 3 (Exam Fraction Subtraction): 7/8 of 1,200 − 3/8 of 640 = ?",
                "Example three: seven eighths of twelve hundred minus three eighths of six forty.",
                "ex3_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Divide First: 1,200 ÷ 8 = 150 -> 150 × 7 = 1,050. అలాగే 640 ÷ 8 = 80 -> 80 × 3 = 240.",
                "Step one: twelve hundred divided by eight is one fifty, times seven ten fifty. Six forty divided by eight is eighty, times three two forty.",
                "ex3_s1", 1.2, "click"
            ),
            L(
                "Step 2 — Final Answer: 1,050 − 240 = 810 ✓!",
                "Step two: ten fifty minus two forty equals eight ten.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! మీ notebook లో ప్రయత్నించండి: 1) 3/5 of 450 − 2/9 of 360,  2) 16⅔% of 1,200 + 33⅓% of 450.",
                "Pause and try. Question one: three fifths of four fifty minus two ninths of three sixty. Question two: sixteen and two-thirds percent of twelve hundred plus thirty-three and one-third percent of four fifty.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1 check: 450 ÷ 5 = 90 (×3 = 270), ఇంకా 360 ÷ 9 = 40 (×2 = 80). సో 270 − 80 = 190 ✓!",
                "Answer one: three fifths of four fifty is two seventy, minus two ninths of three sixty eighty, equals one ninety.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2 check: 16⅔% = 1/6 -> 1,200 ÷ 6 = 200. 33⅓% = 1/3 -> 450 ÷ 3 = 150. Total 200 + 150 = 350 ✓!",
                "Answer two: one sixth of twelve hundred is two hundred, plus one third of four fifty one fifty, equals three fifty.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 4: ALGEBRA IDENTITIES VISUALIZED (ONE AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_04_identities",
        "title": "Algebra Identities Visualized: Step-by-Step Proof & Speed",
        "category": "MODULE 3A • ALGEBRA PATTERNS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Exam లో 87² − 13² లాంటి పెద్ద squares వస్తే చాలా మంది 87 × 87 multiply చేస్తారు — అక్కడే 40 seconds పోతాయి! మనం picture తో దీనిని 2 seconds trick చేద్దాం.",
                "Exam లో big squares వస్తే multiply చేయకూడదు. ముందు picture ద్వారా algebra identity ఎందుకు work అవుతుందో చూద్దాం.",
                "concept_id1", 1.1
            ),
            L(
                "Identity 1: a² − b² = (a − b)(a + b). Picture లో ఒక పెద్ద a × a square నుండి b × b corner కట్ చేస్తే మిగిలే L-shape ను సరిగ్గా (a − b) × (a + b) rectangle గా మడత పెట్టొచ్చు!",
                "First identity: a squared minus b squared equals a minus b times a plus b. Big a square లో నుండి b square cut చేస్తే మిగిలిన area exact గా a minus b times a plus b rectangle అవుతుంది.",
                "concept_id1", 1.3, "click"
            ),
            L(
                "అంటే రెండు numbers ని square చేయాల్సిన పనే లేదు — ఒకసారి Subtract (a−b), ఒకసారి Add (a+b) చేసి multiply చేస్తే చాలు!",
                "అంటే big squares చేయకుండా ఒకసారి minus అండ్ ఒకసారి plus చేసి multiply చేస్తే చాలు.",
                "concept_id1", 1.1
            ),
            L(
                "Example 1 చూద్దాం: 87² − 13² = ? ముందు a = 87, b = 13 అని గుర్తించండి.",
                "Example one చూద్దాం: eighty-seven squared minus thirteen squared.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 — (87 − 13) × (87 + 13): 87 − 13 = 74, ఇంకా 87 + 13 = 100!",
                "Step one: eighty-seven minus thirteen is seventy-four, times eighty-seven plus thirteen hundred.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "Step 2 — 74 × 100 = 7,400 ✓! 87² compute చేయకుండానే 2 seconds లో వచ్చింది.",
                "Step two: seventy-four times one hundred equals seven thousand four hundred.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "ఇంకా ఇదే pattern మీద 3 fast exam combos: 64² − 36² = (28 × 100) = 2,800 ✓!",
                "అలాగే sixty-four squared minus thirty-six squared equals twenty-eight times hundred, two thousand eight hundred.",
                "ex2_s1", 1.2, "click"
            ),
            L(
                "35² − 25² = (10 × 60) = 600 ✓! ఇంకా పక్కపక్కనే ఉన్న numbers అయితే (a−b = 1 కాబట్టి) direct sum: 18² − 17² = 18 + 17 = 35 ✓!",
                "Thirty-five squared minus twenty-five squared equals ten times sixty, six hundred. పక్కపక్కనే ఉంటే eighteen squared minus seventeen squared equals eighteen plus seventeen, thirty-five.",
                "ex2_ans", 1.3, "pop"
            ),
            L(
                "ఇప్పుడు Identity 2 కోసం కొత్త visual చూద్దాం: (a + b)² = a² + 2ab + b²! Beginners చేసే అతిపెద్ద తప్పు (a+b)² ని a² + b² అనుకోవడం.",
                "ఇప్పుడు second identity చూద్దాం: a plus b whole squared equals a squared plus two a b plus b squared. ఇక్కడ two a b ని ఎప్పుడూ మర్చిపోకూడదు.",
                "concept_id2", 1.2, "click"
            ),
            L(
                "Diagram చూడండి: (a + b) side ఉన్న square లో ఒక a² box, ఒక b² box తో పాటు మద్యలో రెండు gold rectangles (ab + ab = 2ab) ఉంటాయి! అందుకే 2ab ఎప్పుడూ miss అవ్వదు.",
                "Diagram లో ఒక a squared block, ఒక b squared block, వాటితో పాటు two gold rectangles ఉంటాయి. అందుకే two a b తప్పనిసరి.",
                "concept_id2", 1.3
            ),
            L(
                "Example 3 చూద్దాం: 2.5² + 3.5² + 2(2.5)(3.5) = ? పొడవుగా కనిపించినా pattern చూడగానే అర్థమవుతుంది: ఇది a² + b² + 2ab రూపంలో ఉంది!",
                "Example three: two point five squared plus three point five squared plus two times two point five times three point five. ఇది direct గా a plus b whole squared pattern.",
                "ex3_q", 1.2, "pop"
            ),
            L(
                "కాబట్టి దీనిని collapse చేస్తే (2.5 + 3.5)² = 6² = 36 ✓!",
                "Collapse చేస్తే two point five plus three point five whole squared, six squared equals thirty-six.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "అదే విధంగా Example 4 (Minus form): 13² + 17² − 2(13)(17) = (17 − 13)² = 4² = 16 ✓!",
                "Example four: thirteen squared plus seventeen squared minus two times thirteen times seventeen. అంటే seventeen minus thirteen whole squared, four squared equals sixteen.",
                "ex4_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) (78² − 22²) ÷ 28,  2) (72 + 48)(72 − 48).",
                "Pause and try. First question: seventy-eight squared minus twenty-two squared, whole divided by twenty-eight. Second question: seventy-two plus forty-eight times seventy-two minus forty-eight.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 78² − 22² = (78 − 22)(78 + 22) = 56 × 100. దీనిని 28 తో divide చేస్తే (56 ÷ 28) × 100 = 2 × 100 = 200 ✓!",
                "Answer one: fifty-six times one hundred divided by twenty-eight equals two times hundred, two hundred.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2: (72 + 48) = 120, ఇంకా (72 − 48) = 24 -> 120 × 24 = 2,880 ✓! (లేదా 72² − 48² = 5,184 − 2,304 = 2,880).",
                "Answer two: one twenty times twenty-four equals two thousand eight hundred eighty.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 5: DECIMALS (WHAT IS A DECIMAL -> MULT -> DIV -> TRACES)
    # ------------------------------------------------------------------
    {
        "id": "v3_05_decimals",
        "title": "Decimals Made Clear: Place Value, Shifting & Cancellation",
        "category": "MODULE 3A • DECIMAL PRECISION",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Decimal point ఎక్కడ పెట్టాలో ఎప్పుడూ guess చేయకండి — ముందు అసలు decimal అంటే ఏంటో 10 seconds లో clarity తెచ్చుకుందాం.",
                "Decimals లో point ఎక్కడ పెట్టాలో ఎప్పుడూ guess చేయకండి. ముందు అసలు decimal meaning clear గా అర్థం చేసుకుందాం.",
                "concept_dec", 1.1
            ),
            L(
                "Point తర్వాత 1 digit ఉంటే ÷10 (ఉదా: 0.3 = 3/10), 2 digits ఉంటే ÷100 (0.03 = 3/100). అంటే decimal places basically denominator లో ఎన్ని zeroes ఉన్నాయో చెప్తాయి!",
                "Point తర్వాత one digit ఉంటే tenths, two digits ఉంటే hundredths. అంటే decimal places denominator లోని zeroes ని సూచిస్తాయి.",
                "concept_dec", 1.2, "click"
            ),
            L(
                "ఇంకో ముఖ్యమైన point: 1 కంటే చిన్న number తో divide చేస్తే answer ఎప్పుడూ BIGGER అవుతుంది! ఎందుకంటే 10 లో ఎన్ని 0.5 halves ఉన్నాయి అంటే 20 halves ఉంటాయి (10 ÷ 0.5 = 20).",
                "One కంటే small number తో divide చేస్తే answer ఎప్పుడూ bigger అవుతుంది. Ten లో ఎన్ని zero point five halves ఉన్నాయి అంటే twenty halves ఉంటాయి.",
                "concept_dec2", 1.3, "click"
            ),
            L(
                "ఇప్పుడు Rule 1 — Multiply: ముందు points తీసేసి normal numbers లాగా multiply చేయండి, తర్వాత రెంటిలో ఉన్న total decimal places లెక్కపెట్టి right నుండి point పెట్టండి.",
                "Rule one for multiplication: ముందు points వదిలేసి multiply చేయండి, చివరలో total decimal places count చేసి point పెట్టండి.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Example 1: 1.2 × 0.03 -> Points వదిలేస్తే 12 × 3 = 36.",
                "Example one: one point two times zero point zero three. Twelve times three equals thirty-six.",
                "ex1_s1", 1.1, "click"
            ),
            L(
                "Places count: 1.2 లో 1 place + 0.03 లో 2 places = Total 3 places! 36 ని 3 places చేస్తే -> Answer = 0.036 ✓!",
                "Total three decimal places కాబట్టి thirty-six కి ముందు zero పెట్టి point వేస్తే zero point zero three six వస్తుంది.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Rule 2 — Divide: Denominator లో decimal ఉండటం కష్టం, కాబట్టి పైన అండ్ కింద ఒకేసారి ×10 లేదా ×100 చేసి point ని right కి shift చేయండి!",
                "Rule two for division: denominator లో decimal పోయేలా top అండ్ bottom రెండిట్లోనూ same places right కి shift చేయండి.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "Example 2: 7.5 ÷ 0.25 -> కింద 2 places ఉన్నాయి కాబట్టి రెంటినీ 2 places shift చేయండి (×100): 750 ÷ 25 = 30 ✓!",
                "Example two: seven point five divided by zero point two five. Two places shift చేస్తే seven fifty divided by twenty-five, thirty.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Example 3 చూడండి: 1.44 ÷ 0.012 -> కింద 3 places ఉన్నాయి! రెంటినీ 3 places shift చేస్తే 1,440 ÷ 12 = 120 ✓!",
                "Example three: one point four four divided by zero point zero one two. Three places shift చేస్తే fourteen forty divided by twelve equals one twenty.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Level 3 Exam Trace — Example 4: (3.6 × 4.5 × 0.2) ÷ (0.09 × 6) = ? ముందే decimal points count balance చేయండి!",
                "ఇప్పుడు Level three Example four చూద్దాం: three point six times four point five times zero point two, divided by zero point zero nine times six.",
                "ex4_q", 1.2, "pop"
            ),
            L(
                "Top లో 1+1+1 = 3 decimals; Bottom లో 2+0 = 2 decimals! కాబట్టి 3 places shift చేస్తే Top = 36×45×2, Bottom = 9×6×10 (లేదా 3.24 ÷ 0.54 = 324 ÷ 54).",
                "Top లో three decimal places, bottom లో two decimal places. Shift చేస్తే simple numbers వస్తాయి.",
                "ex4_s1", 1.3, "click"
            ),
            L(
                "Cancel చేస్తే: 36÷9 = 4, 45÷(6×10)... 324 ÷ 54 = 6 ✓! ఎంత clean గా answer 6 వచ్చిందో చూడండి.",
                "Cancel చేస్తే three twenty-four divided by fifty-four equals six.",
                "ex4_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve 3 quick questions: 1) 0.45×240 + 0.35×360,  2) 6.4 ÷ 0.8,  3) 2.5 × 4.8.",
                "Pause and try these three questions. One: point four five times two forty plus point three five times three sixty. Two: six point four divided by point eight. Three: two point five times four point eight.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 45% of 240 (9/20×240 = 108) + 35% of 360 (7/20×360 = 126) = 234 ✓!",
                "Answer one: one zero eight plus one twenty-six equals two thirty-four.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2: 1 place shift చేస్తే 64 ÷ 8 = 8 ✓! Answer 3: 2.5 = 10/4 కాబట్టి (10÷4)×4.8 = 10 × 1.2 = 12 ✓!",
                "Answer two: sixty-four divided by eight equals eight. Answer three: two point five times four point eight equals twelve.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 6: LAWS OF POWERS & INDICES (WHAT IS POWER -> 1 LAW AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_06_powers_indices",
        "title": "Laws of Powers & Indices: Base, Exponent & All 5 Rules",
        "category": "MODULE 3A • EXPONENT LAWS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Powers చూసి confused అయ్యే beginners కోసం ముందు 'What is What' చూద్దాం: 2³ లో కింద ఉన్న 2 ని Base అంటారు, పైన ఉన్న 3 ని Power లేదా Exponent అంటారు.",
                "ముందు base అంటే ఏంటి power అంటే ఏంటి clear గా చూద్దాం. Two cubed లో two ని base అని, పైన ఉన్న three ని power లేదా exponent అని అంటారు.",
                "concept_pow", 1.1
            ),
            L(
                "2³ అంటే 2+2+2 కాదు — 2 × 2 × 2 అంటే 2 ని 3 సార్లు multiply చేయడం! ఇప్పుడు ఈ ఒక్క logic నుండి 5 index laws అన్నీ ఎందుకు పని చేస్తాయో చూద్దాం.",
                "Two cubed అంటే two plus two plus two కాదు. Two times two times two అని three times multiply చేయడం. ఇదే simple logic నుండి five exponent laws అన్నీ తయారవుతాయి.",
                "concept_pow", 1.3, "click"
            ),
            L(
                "Law 1 (Same Base Multiply -> Powers Add): 2³ × 2⁴ అంటే ముందు three 2s, తర్వాత four 2s -> మొత్తం seven 2s కాబట్టి 2^(3+4) = 2⁷ = 128 ✓! Formula: aᵐ × aⁿ = a^(m+n).",
                "Law one: base same ఉండి multiply చేస్తే powers add అవుతాయి. Three twos పక్కన four twos పెడితే total seven twos అవుతాయి కాబట్టి two power seven, one twenty-eight. Rule: a power m times a power n equals a power m plus n.",
                "law_1", 1.4, "pop"
            ),
            L(
                "Law 2 (Same Base Divide -> Powers Subtract): (2⁵ × 2³) ÷ 2⁶ లో పైన 2⁸, కింద 2⁶ -> 6 twos కట్ అయితే మిగిలేది 2^(8−6) = 2² = 4 ✓! Formula: aᵐ ÷ aⁿ = a^(m−n).",
                "Law two: base same ఉండి divide చేస్తే powers subtract అవుతాయి. పైన eight twos లో కింది six twos cancel అయితే two squared మిగులుతుంది, answer four. Rule: a power m divided by a power n equals a power m minus n.",
                "law_2", 1.4, "click"
            ),
            L(
                "Law 3 (Power of a Power -> Multiply): (3²)³ అంటే (3² × 3² × 3²) — 3² మూడు సార్లు! మొత్తం 2×3 = 6 threes -> 3⁶ = 729 ✓! జాగ్రత్త: 3²⁺³ = 3⁵ అని add చేయకండి.",
                "Law three: power పైన bracket పెట్టి power ఉంటే powers ని multiply చేయాలి, add చేయకూడదు. Three squared whole cubed అంటే three squared ని three times multiply చేయడం, so two times three equals six, three power six equals seven twenty-nine.",
                "law_3", 1.4, "click"
            ),
            L(
                "Law 4 (Zero Power = 1): 5⁰ ఎందుకు 1 అవుతుంది? చూద్దాం: 5³ ÷ 5³ = 125 ÷ 125 = 1. Law 2 ప్రకారం 5^(3−3) = 5⁰. సో ఏ number power 0 అయినా answer 1 (a ≠ 0) ✓!",
                "Law four: anything power zero equals one, చాలా మంది zero అనుకుని తప్పు చేస్తారు. Proof చూడండి: five cubed divided by five cubed equals one, అదే time లో powers subtract చేస్తే five power zero వస్తుంది. కాబట్టి anything power zero is one.",
                "law_4", 1.4, "pop"
            ),
            L(
                "Law 5 (Negative Power = Reciprocal): 2⁻³ అంటే negative sign చూసి minus answer అనకండి! Negative power కేవలం upside-down అంటే 1/2³ = 1/8 అని మాత్రమే అర్థం!",
                "Law five: negative power చూసి minus sign answer అనుకోకండి. Negative power అంటే reciprocal అని మాత్రమే meaning. Two power minus three అంటే one over two cubed, one eighth.",
                "law_5", 1.3, "pop"
            ),
            L(
                "అదే విధంగా Fraction కి negative power ఉంటే numerator ఇంకా denominator reverse చేయండి: (2/3)⁻² = (3/2)² = 9/4 ✓!",
                "Fraction కి negative power వస్తే simple గా flip చేయండి. Two thirds power minus two becomes three halves whole squared, which is nine fourths.",
                "law_5", 1.4, "click"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 7⁰ + 3²,  2) 4³ × 5²,  3) (2⁵ × 2³) ÷ 2⁶.",
                "Pause and try. Question one: seven power zero plus three squared. Question two: four cubed times five squared. Question three: two power five times two cubed divided by two power six.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 7⁰ = 1 (zero కాదు!), 3² = 9 -> 1 + 9 = 10 ✓!",
                "Answer one: seven power zero is one, plus nine equals ten.",
                "ans_1", 1.1, "chime"
            ),
            L(
                "Answer 2: 4³ = 64, 5² = 25 -> 64 × 25 = 6,400 ÷ 4 = 1,600 ✓! Answer 3: 2^(5+3−6) = 2² = 4 ✓!",
                "Answer two: sixty-four times twenty-five equals sixteen hundred. Answer three: two squared equals four.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 7: MISSING NUMBERS (?) — WHAT IS ? -> ONE TRACE AT A TIME
    # ------------------------------------------------------------------
    {
        "id": "v3_07_missing_numbers",
        "title": "Missing Numbers (?): Balance Scale & Step-by-Step Reverse",
        "category": "MODULE 3A • SOLVE FOR ?",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Question mark (?) ఉన్న sums చూస్తే ముందు దీని meaning చూడండి: ? అంటే ఒక secret empty box, మరియు '=' అంటే balanced త్రాసు (scale)!",
                "Missing number questions లో ముందు meaning చూడండి. Question mark అంటే ఒక secret box, ఇంకా equals అంటే balanced weighing scale.",
                "concept_eq", 1.1
            ),
            L(
                "Rule: ముందు తెలిసిన numbers అన్నీ simplify చేయండి. ఆ తర్వాత number ని '=' దాటి అవతలికి పంపితే దాని opposite operation అవుతుంది: + ⟷ −,  × ⟷ ÷,  √ ⟷ ²!",
                "Golden rule: ముందు తెలిసిన side simplify చేసి, తర్వాత number ని equals దాటి పంపి opposite operation చేయండి. Plus becomes minus, times becomes divide, root becomes square.",
                "concept_eq", 1.3, "click"
            ),
            L(
                "Trace 1 ఒక్కటే చూద్దాం: 45% of 360 + ? = 25% of 880.",
                "Trace one చూడండి: forty-five percent of three sixty plus question mark equals twenty-five percent of eight eighty.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Known parts simplify: 45% of 360 = 162, ఇంకా 25% of 880 = 220. ఇప్పుడు 162 + ? = 220.",
                "Step one: left side one sixty-two, right side two twenty. One sixty-two plus question mark equals two twenty.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "Step 2 — +162 ని '=' దాటి అవతలికి పంపితే −162 అవుతుంది -> ? = 220 − 162 = 58 ✓!",
                "Step two: two twenty minus one sixty-two equals fifty-eight.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "Trace 2 చూద్దాం: ? ÷ 12 = 48 + 24. ముందు right side add చేయండి: 48 + 24 = 72 -> ? ÷ 12 = 72.",
                "Trace two: question mark divided by twelve equals forty-eight plus twenty-four, which is seventy-two.",
                "ex2_s1", 1.2, "pop"
            ),
            L(
                "ఇప్పుడు ÷12 అవతలికి వెళ్తే ×12 అవుతుంది -> ? = 72 × 12 = 864 ✓!",
                "Divide twelve అవతలికి వెళ్తే multiply twelve అవుతుంది. Seventy-two times twelve equals eight sixty-four.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Trace 3 (Square Root లో ?): √? × 12 = 144. Step 1: ×12 అవతలికి పంపి divide చేయండి -> √? = 144 ÷ 12 = 12.",
                "Trace three: root question mark times twelve equals one forty-four. Divide by twelve చేస్తే root question mark equals twelve.",
                "ex3_s1", 1.2, "pop"
            ),
            L(
                "Step 2: √ తీసేయాలంటే రెండు sides ని square చేయాలి -> ? = 12² = 144 ✓!",
                "Root పోవాలంటే square చేయాలి. Twelve squared equals one forty-four.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "Trace 4 (Power లో ?): 2^? × 4³ = 2¹¹. ఇక్కడ 4 ని base 2 గా మార్చండి: 4 = 2² కాబట్టి 4³ = (2²)³ = 2⁶!",
                "Trace four: two power question mark times four cubed equals two power eleven. Four cubed అంటే two squared cubed, which is two power six.",
                "ex4_s1", 1.2, "pop"
            ),
            L(
                "ఇప్పుడు 2^(? + 6) = 2¹¹ -> Base same కాబట్టి powers equate చేయండి: ? + 6 = 11 -> ? = 5 ✓!",
                "Now question mark plus six equals eleven, so answer equals five.",
                "ex4_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve: ? × 15 = 25% of 1,200 − 30.",
                "Pause and try. Question mark times fifteen equals twenty-five percent of twelve hundred minus thirty.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer step-by-step: ముందు right side -> 25% of 1,200 = 300. 300 − 30 = 270.",
                "Answer check: twenty-five percent of twelve hundred is three hundred, minus thirty equals two seventy.",
                "ans_s1", 1.1, "click"
            ),
            L(
                "ఇప్పుడు ? × 15 = 270 -> ? = 270 ÷ 15 = 18 ✓!",
                "Two seventy divided by fifteen equals eighteen.",
                "ans_fin", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 8: MODULE 3A REAL EXAM LINK (1 QUESTION AT A TIME — STEP BY STEP)
    # ------------------------------------------------------------------
    {
        "id": "v3_08_exam_link_3a",
        "title": "Module 3A Exam Link: 5 Real Questions One by One",
        "category": "MODULE 3A • REAL EXAM TRACES",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు Module 3A లో నేర్చుకున్న అన్ని rules వాడుతూ 5 real exam questions ఒక్కొక్కటిగా ప్రశాంతంగా trace చేద్దాం.",
                "ఇప్పుడు Module three A లోని అన్ని methods వాడుతూ five real exam questions ఒక్కొక్కటిగా solve చేద్దాం.",
                "intro", 1.0
            ),
            L(
                "Exam Q1: (1,296 ÷ 36) × 15 + 17² − 140 = ? ఇక్కడ bracket + square ముందు చేద్దాం.",
                "Exam question one: twelve ninety-six divided by thirty-six, times fifteen, plus seventeen squared minus one forty.",
                "q1_q", 1.1, "pop"
            ),
            L(
                "Step 1: Video 2 నుండి 36² = 1,296 తెలుసు -> 1,296 ÷ 36 = 36! ఇప్పుడు 36 × 15: 36 × 10 = 360 + half (180) = 540. ఇంకా 17² = 289.",
                "Step one: twelve ninety-six divided by thirty-six equals thirty-six. Thirty-six times fifteen equals five forty. Seventeen squared two eighty-nine.",
                "q1_s1", 1.3, "click"
            ),
            L(
                "Step 2: 540 + 289 = 829 -> 829 − 140 = 689 ✓!",
                "Step two: five forty plus two eighty-nine eight twenty-nine, minus one forty equals six eighty-nine.",
                "q1_ans", 1.3, "chime"
            ),
            L(
                "Exam Q2: 125% of 640 − 87.5% of 480 = ? Fraction table వెంటనే use చేయండి.",
                "Exam question two: one twenty-five percent of six forty minus eighty-seven point five percent of four eighty.",
                "q2_q", 1.1, "pop"
            ),
            L(
                "Step 1: (5/4 × 640) = 800, ఇంకా (7/8 × 480) = 420 -> Answer: 800 − 420 = 380 ✓!",
                "Five fourths of six forty eight hundred, minus seven eighths of four eighty four twenty, equals three eighty.",
                "q2_ans", 1.3, "chime"
            ),
            L(
                "Exam Q3: 5/12 of 960 + 7/15 of 450 − 2/3 of 540 = ? గుర్తుందా — Divide First!",
                "Exam question three: five twelfths of nine sixty plus seven fifteenths of four fifty minus two thirds of five forty.",
                "q3_q", 1.1, "pop"
            ),
            L(
                "Step 1: 960÷12 = 80 (×5 = 400). 450÷15 = 30 (×7 = 210). 540÷3 = 180 (×2 = 360).",
                "Divide first: eighty times five four hundred, thirty times seven two ten, one eighty times two three sixty.",
                "q3_s1", 1.2, "click"
            ),
            L(
                "Step 2: 400 + 210 = 610 -> 610 − 360 = 250 ✓!",
                "Four hundred plus two ten minus three sixty equals two fifty.",
                "q3_ans", 1.3, "chime"
            ),
            L(
                "Exam Q4: √4,225 + ∛5,832 + 12² = ? Roots చూసి కంగారు పడకండి — Video 2 trick వాడదాం.",
                "Exam question four: square root of forty-two twenty-five plus cube root of fifty-eight thirty-two plus twelve squared.",
                "q4_q", 1.1, "pop"
            ),
            L(
                "Step 1: √4,225 — చివర 25 ఉంది (5), ముందు 42 = 6 × 7 కాబట్టి √4,225 = 65!",
                "Square root of forty-two twenty-five ends in twenty-five, forty-two is six times seven, so answer sixty-five.",
                "q4_s1", 1.2, "click"
            ),
            L(
                "Step 2: ∛5,832 — చివర 2 ఉంది కాబట్టి unit digit = 8! Last 3 digits (832) మూస్తే మిగిలిన 5 అనేది 1³ (1) ఇంకా 2³ (8) మధ్య ఉంది -> tens digit 1 -> సో ∛5,832 = 18!",
                "Cube root of fifty-eight thirty-two ends in two, so unit digit is eight. Cover three digits, leaving five between one cubed and two cubed, so tens digit is one. Cube root equals eighteen.",
                "q4_s2", 1.3, "click"
            ),
            L(
                "Step 3: 65 + 18 + 144 = 227 ✓! ఇదే real speed.",
                "Final sum: sixty-five plus eighteen plus one forty-four equals two twenty-seven.",
                "q4_ans", 1.3, "chime"
            ),
            L(
                "Bonus Timed Exam Q5: 3,600 ÷ 15 ÷ 8 × 5 = ? ఇక్కడ rule: అన్నీ ÷ మరియు × ఉన్నాయి కాబట్టి strictly Left to Right!",
                "Bonus question five: three thousand six hundred divided by fifteen divided by eight times five. Strictly left to right.",
                "q5_q", 1.1, "pop"
            ),
            L(
                "Step 1: 3,600 ÷ 15 = 240 -> తర్వాత 240 ÷ 8 = 30 -> చివరలో 30 × 5 = 150 ✓!",
                "Three thousand six hundred divided by fifteen two forty, divided by eight thirty, times five equals one fifty.",
                "q5_ans", 1.3, "chime"
            ),
            L(
                "Companion Worksheet లోని Levels 1 & 2 (50 questions) solve చేసి చెక్ చేయండి — ఇప్పుడు Part 3B Approximation start చేద్దాం!",
                "Worksheet లోని levels one and two solve చేయండి. ఇప్పుడు మనం part three B approximation start చేద్దాం.",
                "wrap_3a", 1.3, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 9: MODULE 3B APPROXIMATION INTRO (ONE STEP AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_09_approx_opening",
        "title": "Module 3B: What Is Approximation & Exam Pattern",
        "category": "MODULE 3B • APPROXIMATION INTRO",
        "accent": TEAL,
        "lead": 0.9,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Part 3B! ముందు beginners కోసం clear difference తెలుసుకుందాం: Part 3A Simplification లో మనకు 100% exact answer కావాలి.",
                "Welcome to Part three B. ముందు beginners కోసం clear difference చూద్దాం. Three A లో మనకు exact answer కావాలి, point కూడా miss అవ్వకూడదు.",
                "what_approx", 1.2, "piano_note"
            ),
            L(
                "కానీ Part 3B Approximation లో decimals అస్సలు exact చేయొద్దు — మనకి దగ్గరగా ఉన్న option ని smart rounding తో 25 seconds లో catch చేస్తే చాలు!",
                "కానీ Part three B approximation లో exact calculation waste of time. Smart గా దగ్గరి clean numbers కి round చేసి closest option pick చేయడమే concept.",
                "what_approx", 1.3, "click"
            ),
            L(
                "Approximation ఎప్పుడు వాడాలి? Question లో 'What approximate value should come in place of the question mark?' లేదా '≈' కనిపించినప్పుడు మాత్రమే!",
                "ఎప్పుడు వాడాలి? Question heading లో What approximate value should come in place of the question mark అని ఉన్నప్పుడు మాత్రమే round చేయాలి.",
                "question", 1.3, "click"
            ),
            L(
                "Sample చూడండి: 24.98% of 639.8 + 15.1² = ? ఈ ugly numbers చూస్తే point zero two, point two తేడా మాత్రమే కనిపిస్తుంది.",
                "Sample చూడండి: twenty-four point nine eight percent of six thirty-nine point eight plus fifteen point one squared. చూడడానికి కష్టంగా ఉన్నా numbers చాలా friendly దగ్గరలో ఉన్నాయి.",
                "question", 1.2
            ),
            L(
                "ఇప్పుడు options చూడండి: A) 365, B) 375, C) 385, D) 395. ఇక్కడ 10-10 gap ఉంది కాబట్టి exact decimals multiply చేయడం purely time waste!",
                "Options చూడండి: three sixty-five, three seventy-five, three eighty-five, three ninety-five. Ten ten gap ఉంది కాబట్టి point eight, point one multiply చేయడం purely waste.",
                "options", 1.3, "pop"
            ),
            L(
                "ఇక్కడ 24.98% ⟶ 25% (1/4), 639.8 ⟶ 640, ఇంకా 15.1 ⟶ 15 గా మార్చితే 160 + 225 = 385 (Option C) 5 seconds లో దొరుకుతుంది!",
                "Twenty-four point nine eight percent turns into one fourth, six thirty-nine point eight turns into six forty, fifteen point one turns into fifteen. One sixty plus two twenty-five equals three eighty-five.",
                "why_friendly", 1.4, "click"
            ),
            L(
                "Recent shifts (like August 2026 Prelims) లో Approximation తో పాటు Number Series, DI, Quadratics & Arithmetic కనిపించాయి. మీరు 2–3 recent shift papers కూడా check చేయండి!",
                "Recent August twenty twenty-six Prelims shifts లో కూడా Approximation questions ఒక main block గా వచ్చాయి, వాటితో పాటు number series, D I, quadratic equations అండ్ arithmetic వచ్చాయి. Latest shift papers తప్పకుండా check చేయండి.",
                "shift_mix", 1.5, "pop"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 10: RULE 1 FRIENDLY NUMBER ROUNDING
    # ------------------------------------------------------------------
    {
        "id": "v3_10_round_friendly",
        "title": "Approximation Rule 1: Round to Friendly Numbers",
        "category": "MODULE 3B • FRIENDLY ROUNDING",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "అసలు 'Friendly Number' అంటే ఏంటి? ఏ number అయితే divide, multiply లేదా square చేయడానికి 1 second లో అతుక్కుపోతుందో అదే friendly number!",
                "ముందు friendly number అంటే ఏంటో చూద్దాం. ఏ number అయితే table లో లేదా fraction లో easy గా cut అవుతుందో అదే friendly number.",
                "concept_round", 1.1
            ),
            L(
                "ఉదాహరణకు: 24.98 ⟶ 25,  15.1 ⟶ 15,  39.8 ⟶ 40.",
                "Examples చూడండి: twenty-four point nine eight becomes twenty-five, fifteen point one becomes fifteen, thirty-nine point eight becomes forty.",
                "num_1", 1.1, "click"
            ),
            L(
                "పెద్ద numbers అయితే: 799.7 ⟶ 800,  639.8 ⟶ 640! కేవలం 0.2 లేదా 0.3 తేడా మాత్రమే కాబట్టి error అస్సలు ఉండదు.",
                "Seven ninety-nine point seven becomes eight hundred, six thirty-nine point eight becomes six forty.",
                "num_2", 1.2, "click"
            ),
            L(
                "అలాగే Ugly Percentages ని మన Video 2 friendly fractions కి round చేయండి: 24.98% ⟶ 25% (1/4),  12.48% ⟶ 12.5% (1/8)!",
                "Percentages ని కూడా friendly fractions కి round చేయండి: twenty-four point nine eight percent is one fourth, twelve point four eight is one eighth.",
                "pct_1", 1.2, "pop"
            ),
            L(
                "ఇంకా 33.4% ⟶ 1/3,  16.6% ⟶ 1/6,  14.3% ⟶ 1/7! Decimal 0.2 లేదా 0.3 లోపల ఉన్నప్పుడు ఈ swaps exact లానే పని చేస్తాయి.",
                "Thirty-three point four percent is one third, sixteen point six is one sixth, fourteen point three is one seventh.",
                "pct_2", 1.3, "click"
            ),
            L(
                "ఇప్పుడు మన opening question ఒక్కటే center లో solve చేద్దాం: 24.98% of 639.8 + 15.1² ≈ ?",
                "Opening question ని step by step trace చేద్దాం: twenty-four point nine eight percent of six thirty-nine point eight plus fifteen point one squared.",
                "ex_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Friendly inputs మార్చండి: (1/4 × 640) + 15².",
                "Step one, friendly numbers పెట్టండి: quarter of six forty plus fifteen squared.",
                "ex_s1", 1.2, "click"
            ),
            L(
                "Step 2: 640 ÷ 4 = 160, ఇంకా 15² = 225 -> Step 3: 160 + 225 = 385 (Option C ✓)!",
                "Six forty divided by four one sixty, plus fifteen squared two twenty-five equals three eighty-five, direct గా option C.",
                "ex_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 12.48% of 801 + 33.4% of 598 ≈ ?",
                "Pause and try. Twelve point four eight percent of eight hundred one plus thirty-three point four percent of five ninety-eight.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Step 1 Round: 12.48% ⟶ 1/8, 801 ⟶ 800, 33.4% ⟶ 1/3, 598 ⟶ 600.",
                "Answer check: round చేస్తే one eighth of eight hundred plus one third of six hundred.",
                "ans_s1", 1.1, "click"
            ),
            L(
                "Answer: 100 + 200 = 300 ✓! (దీని exact calculator value 299.7 — కేవలం 0.3 మాత్రమే తేడా!)",
                "One hundred plus two hundred equals three hundred. Exact value two ninety-nine point seven, super accurate.",
                "ans_fin", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 11: RULE 2 ROOTS, CUBES & GAP FORMULA (CONCEPT -> TRACE)
    # ------------------------------------------------------------------
    {
        "id": "v3_11_roots_cubes",
        "title": "Approximation Rule 2: Nearest Roots & Linear Gap Formula",
        "category": "MODULE 3B • NEAREST SQUARE / CUBE",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Exam లో √2,410 లేదా ∛3,370 లాంటి non-perfect roots కనిపిస్తే long division అస్సలు చేయకండి — దగ్గర్లోని perfect square లేదా cube తో bracket చేయండి.",
                "Non-perfect roots కనిపిస్తే దగ్గర్లోని perfect square లేదా cube తో estimate చేయాలి.",
                "concept_root", 1.1
            ),
            L(
                "చూడండి: Video 2 నుండి 49² = 2,401 అండ్ 50² = 2,500 తెలుసు! 2,410 అనేది 2,401 కి చాలా దగ్గరగా ఉంది కాబట్టి √2,410 ≈ 49 ✓!",
                "Forty-nine squared is twenty-four zero one. Twenty-four ten దానికి చాలా close ఉంది కాబట్టి root about forty-nine.",
                "ex1_sq", 1.2, "click"
            ),
            L(
                "అలాగే Cubes లో: 15³ = 3,375 -> కాబట్టి ∛3,370 ≈ 15 ✓! మరియు 13³ = 2,197 -> కాబట్టి ∛2,196 ≈ 13 ✓!",
                "Cubes లో: fifteen cubed is thirty-three seventy-five కాబట్టి cube root of thirty-three seventy about fifteen. Thirteen cubed twenty-one ninety-seven కాబట్టి cube root of twenty-one ninety-six equals thirteen.",
                "ex1_cu", 1.3, "pop"
            ),
            L(
                "కానీ number రెండు squares మధ్యలో ఉండి option close ఉంటే? అప్పుడు Gap Linear Shortcut వాడండి: √(N² − g) ≈ N − g / (2N)!",
                "ఒకవేళ number two squares మధ్యలో ఉంటే, gap linear shortcut వాడండి: N minus gap divided by two N.",
                "concept_gap", 1.2, "click"
            ),
            L(
                "ఎందుకు ÷(2N)? ఎందుకంటే N² నుండి (N+1)² కి మధ్య gap సుమారు 2N ఉంటుంది — కాబట్టి ప్రతి step విలువ 1 ÷ (2N) అన్నమాట!",
                "ఎందుకంటే N squared ఇంకా N plus one squared మధ్య distance roughly two N ఉంటుంది.",
                "concept_gap", 1.2
            ),
            L(
                "Example చూద్దాం: √7,990 ≈ ? ఇక్కడ దగ్గర perfect square 90² = 8,100!",
                "Example: square root of seventy-nine ninety. Nearest square ninety squared equals eighty-one hundred.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Gap కనుక్కోండి: 8,100 − 7,990 = 110.",
                "Step one, gap equals eighty-one hundred minus seventy-nine ninety, one hundred ten.",
                "ex2_s1", 1.2, "click"
            ),
            L(
                "Step 2 — 2N తో divide చేయండి: 2 × 90 = 180. 110 ÷ 180 = 11/18 ≈ 0.6.",
                "Step two, divide one ten by twice ninety, one eighty, which gives about zero point six.",
                "ex2_s2", 1.2, "click"
            ),
            L(
                "Step 3 — Subtract from 90: 90 − 0.6 = 89.4 ✓! (Calculator లో √7,990 = 89.387!)",
                "Step three: ninety minus point six equals eighty-nine point four. Calculator లో కూడా exact గా eighty-nine point three nine వస్తుంది.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Estimate: √2,410 + 15.1² ≈ ?",
                "Pause and try. Estimate square root of twenty-four ten plus fifteen point one squared.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Step 1 Round: √2,410 ≈ 49, 15.1 ≈ 15 -> 49 + 15² = 49 + 225 = 274 ✓! (Exact value = 277.1 — wide option gap లో easy win!)",
                "Answer check: forty-nine plus fifteen squared two twenty-five equals two seventy-four.",
                "ans_fin", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 12: RULE 3 ERROR CONTROL (1 STEP / CARD AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_12_error_control",
        "title": "Rule 3: Control the Error Meter (Never Multiply Big Errors)",
        "category": "MODULE 3B • ERROR SAFETY",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Approximation లో 90% beginners చేసే తప్పు ఇక్కడే ఉంటుంది — దాని పేరే Error Drift! ముందు 'Error' అంటే ఏంటి, అది ఎప్పుడు పెరుగుతుందో తెలుసుకుందాం.",
                "Approximation లో marks పోయే Error Control concept చాలా important. అసలు error అంటే మనం round చేసినప్పుడు వచ్చే చిన్న gap, ఇది operations బట్టి ఎలా మారుతుందో చూడండి.",
                "concept_err", 1.2
            ),
            L(
                "Addition / Subtraction లో మీరు 100.3 ని 100 చేసినా error 0.3 మాత్రమే — అది అక్కడే ఆగిపోతుంది, పెద్దది కాదు.",
                "Addition లేదా subtraction లో ఒక small decimal round చేస్తే ఆ error చిన్నగానే ఆగిపోతుంది, అస్సలు పెరగదు.",
                "concept_err", 1.2
            ),
            L(
                "కానీ Multiplication అండ్ Squares లో rounding error మళ్ళీ మళ్ళీ multiply అవుతుంది! చూడండి Danger Card: 4.6 × 4.6 true value = 21.16. మీరు రెండింటినీ 5 × 5 = 25 చేస్తే +18.1% RED ERROR! (+3.84 ఎక్కువ అయింది).",
                "కానీ multiplication అండ్ squares లో rounding error ఎన్నో సార్లు multiply అయి పెద్దదవుతుంది. Danger Card: four point six squared actual value twenty-one point one six. కానీ మీరు five squared twenty-five వేస్తే eighteen percent error వస్తుంది, option jump అవ్వచ్చు.",
                "card_bad", 1.4, "impact"
            ),
            L(
                "ఇప్పుడు Safe Card చూడండి: అదే 4.6² ని 5 చేయకుండా దగ్గర్లోని 4.5² = 20.25 తీసుకుంటే కేవలం −4.3% gap మాత్రమే — GREEN ZONE! అలాగే 18.6² (345.96) ని 19² (361) అనుకోకుండా 18.5² (342.25) తీసుకోవడం super safe.",
                "Safe Card చూడండి: అదే four point six ని five చేయకుండా దగ్గర్లోని four point five squared twenty point two five వేస్తే కేవలం four point three percent gap మాత్రమే ఉంటుంది. Squares లో ఎప్పుడూ half step close గా ఉండండి.",
                "card_good", 1.5, "pop"
            ),
            L(
                "ఇప్పుడు Pro Balance Trick — Golden Rule: Multiply లో ఒక number ని UP కి round చేస్తే, పక్కన ఉన్న number ని DOWN కి round చేయండి!",
                "ఇప్పుడు Pro Balance Trick: multiplication లో error neutral చేయాలంటే, first number ని కొంచెం పైకి round చేసినప్పుడు, second number ని కొంచెం కిందికి round చేయండి.",
                "card_cancel", 1.3, "click"
            ),
            L(
                "చూడండి: 19.8 × 20.2. 19.8 ని +0.2 పైకి (20), 20.2 ని −0.2 కిందికి (20) చేస్తే 20 × 20 = 400! దీని actual value 399.96 — అంటే కేవలం 0.01% error మాత్రమే!",
                "Example చూడండి: nineteen point eight times twenty point two లో first number ను point two పైకి, second number ను point two కిందికి చేస్తే twenty times twenty, four hundred వస్తుంది. Actual value three ninety-nine point nine six, అంటే virtually zero error.",
                "card_cancel", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 13: RULES 4 & 5 OPTION GAP & LAST DIGIT
    # ------------------------------------------------------------------
    {
        "id": "v3_13_option_gap_last_digit",
        "title": "Rules 4 & 5: Option Gap Check & Last-Digit Elimination",
        "category": "MODULE 3B • OPTION INTELLIGENCE",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Approximation లో pen పెట్టే ముందే కనీసం 1 second options ని scan చేయండి — ఎందుకంటే options ఎంత దూరంగా ఉన్నాయో దాన్ని బట్టే మన rounding tightness decide అవుతుంది!",
                "Calculate చేసే ముందే కనీసం one second exam options gap ని check చేయండి. Options మధ్య distance ని బట్టే ఎంత rough లేదా tight గా round చేయాలో అర్థమవుతుంది.",
                "concept_gap", 1.2
            ),
            L(
                "Case 1 — Wide Options: 365, 375, 385, 395 లా 10 లేదా అంతకంటే ఎక్కువ gap ఉంటే normal rough rounding తో 15 seconds లో correct option పెట్టేయవచ్చు.",
                "Wide options అంటే ten లేదా ఎక్కువ gap ఉన్నప్పుడు, clean nearest whole rounding తోనే safe గా answer pick చేయవచ్చు, speed doubled.",
                "wide", 1.3, "click"
            ),
            L(
                "Case 2 — Tight Options: 387, 388, 389, 391 లా కేవలం 1–2 gap ఉంటే ఎట్టి పరిస్థితుల్లోనూ rough round చేయకండి! 0.5 accuracy లేదా UP/DOWN balance తప్పనిసరి.",
                "కానీ options three eighty-seven, three eighty-eight, three eighty-nine లా కేవలం decimal distance లో ఉంటే rough rounding వాడకండి. Balanced half-step rounding వాడకపోతే minus point two five పడుతుంది.",
                "tight", 1.4, "impact"
            ),
            L(
                "ఇప్పుడు Rule 5 — Last-Digit Check: ఒక ముఖ్యమైన rule గుర్తుంచుకోండి: Last-Digit trick Approximation లో పనిచేయదు! కేవలం Exact Simplification లోనే వాడాలి.",
                "Rule five, last-digit check. Beginners కచ్చితంగా గుర్తుపెట్టుకోండి: last digit trick Approximation లో పని చేయదు, కేవలం Exact Simplification లో options ending digits వేరేగా ఉన్నప్పుడే వాడాలి.",
                "ld_q", 1.3, "pop"
            ),
            L(
                "Example చూడండి: 37 × 43 = ? Options: 1,590, 1,591, 1,622. పూర్తి multiplication వద్దు — కేవలం last digits చూడండి: 7 × 3 = 21 -> answer కచ్చితంగా 1 తో end అవ్వాలి!",
                "Example: exact thirty-seven times forty-three కావాలి. Options ending zero, one, two ఉన్నాయి. కేవలం చివరి digits seven times three twenty-one చూస్తే answer one తో end అవ్వాలి.",
                "ld_s1", 1.3, "click"
            ),
            L(
                "Options లో 1 తో end అయ్యేది ఒక్కటే ఉంది: Option B 1,591 ✓! 2 seconds లో complete!",
                "Options లో ఒకటే one తో end అవుతోంది కాబట్టి one thousand five ninety-one direct pick, two seconds లో solved.",
                "ld_ans", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 14: APPROXIMATION WORKED EXAMPLES (ONE BY ONE)
    # ------------------------------------------------------------------
    {
        "id": "v3_14_worked_examples_3b",
        "title": "6 Approximation Exam Traces (1 by 1 + Exact Proof)",
        "category": "MODULE 3B • FULL EXAM TRACES",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు 6 complete approximation examples ఒక్కొక్కటిగా trace చేసి, మన estimated answer true exact value తో ఎంత close గా ఉందో proof చూద్దాం!",
                "ఇప్పుడు six complete approximation examples ఒక్కొక్కటిగా solve చేసి exact value తో compare చేద్దాం.",
                "intro", 1.0
            ),
            L(
                "Example 1: 1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ?",
                "Example one: fifteen ninety-nine point eight divided by fifteen point nine plus twenty-four point nine times three point one.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 Round: 1,600 ÷ 16 + 25 × 3 = 100 + 75 -> Answer: 175 ✓! (Exact calculator answer: 177.8)",
                "Round చేస్తే sixteen hundred divided by sixteen one hundred, plus twenty-five times three seventy-five, equals one seventy-five. Exact value one seventy-seven point eight.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "Example 2: √8,100.9 + 17.98 × 7.9 ≈ ? 8,100.9 అనేది సరిగ్గా 90² దగ్గర ఉంది!",
                "Example two: square root of eighty-one hundred point nine plus seventeen point nine eight times seven point nine.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "Step 1 Round: 90 + (18 × 8) = 90 + 144 = 234 ✓! (Exact answer: 232.0)",
                "Root ninety, plus eighteen times eight one forty-four, equals two thirty-four. Exact value two thirty-two.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Example 3: 35.02% of 799.7 − 14.9 × 4.1 ≈ ?",
                "Example three: thirty-five point zero two percent of seven ninety-nine point seven minus fourteen point nine times four point one.",
                "ex3_q", 1.1, "pop"
            ),
            L(
                "Step 1: 35% of 800 = 35 × 8 = 280. 15 × 4 = 60 -> 280 − 60 = 220 ✓! (Exact: 219.0 — కేవలం 1 తేడా!)",
                "Thirty-five percent of eight hundred two eighty, minus fifteen times four sixty, equals two twenty. Exact value two nineteen.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "Example 4: 48.9 × 11.1 − 399.7 ÷ 7.9 ≈ ? ఇక్కడ కూడా +0.1 / −0.1 balanced ఉంది!",
                "Example four: forty-eight point nine times eleven point one minus three ninety-nine point seven divided by seven point nine.",
                "ex4_q", 1.1, "pop"
            ),
            L(
                "Step 1: 49 × 11 = 539 (49×10 + 49). 400 ÷ 8 = 50 -> 539 − 50 = 489 ✓! (Exact: 492.2)",
                "Forty-nine times eleven five thirty-nine, minus four hundred divided by eight fifty, equals four eighty-nine. Exact value four ninety-two point two.",
                "ex4_ans", 1.3, "chime"
            ),
            L(
                "Example 5 (Level 5 Balanced): 14.98% of 1,201 + 9.9 × 20.2 ≈ ?",
                "Example five: fourteen point nine eight percent of twelve hundred one plus nine point nine times twenty point two.",
                "ex5_q", 1.1, "pop"
            ),
            L(
                "Step 1: 15% of 1,200 = 180. (10 × 20) = 200 -> 180 + 200 = 380 ✓! (Exact: 379.9 — కేవలం 0.03% మాత్రమే gap!)",
                "Fifteen percent of twelve hundred one eighty, plus ten times twenty two hundred, equals three eighty. Exact value three seventy-nine point nine.",
                "ex5_ans", 1.3, "chime"
            ),
            L(
                "Example 6 (Fraction Rounding): 3/7 of 497 + 5/9 of 1,079 ≈ ? ఇక్కడ 497 కి దగ్గర్లో 497 నే 7 తో exact గా పోతుంది (71×7), అండ్ 1,079 కి 1,080 (9 తో పోతుంది)!",
                "Example six: three sevenths of four ninety-seven plus five ninths of ten seventy-nine. Four ninety-seven seven తో exact గా cut అవుతుంది, ten seventy-nine ని ten eighty గా తీసుకోండి.",
                "ex6_q", 1.2, "pop"
            ),
            L(
                "Step 1: (497 ÷ 7)×3 = 71×3 = 213. (1,080 ÷ 9)×5 = 120×5 = 600 -> 213 + 600 = 813 ✓! (Exact: 812.4)",
                "Seventy-one times three two thirteen, plus one twenty times five six hundred, equals eight thirteen. Exact value eight twelve point four.",
                "ex6_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve: 1) 9.98 × 30.1 + 199.7,  2) 4,999 ÷ 24.9 − 7.1 × 9.9.",
                "Pause and try. Nine point nine eight times thirty point one plus one ninety-nine point seven. ఇంకా four nine nine nine divided by twenty-four point nine minus seven point one times nine point nine.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 10 × 30 + 200 = 300 + 200 = 500 ✓! (Exact: 500.1)",
                "Answer one: ten times thirty plus two hundred equals five hundred.",
                "ans_1", 1.1, "chime"
            ),
            L(
                "Answer 2: 5,000 ÷ 25 − 7 × 10 = 200 − 70 = 130 ✓! (Exact: 130.5)",
                "Answer two: five thousand divided by twenty-five two hundred minus seventy equals one thirty.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 15: 4 APPROXIMATION TRAPS & TIME BUDGET
    # ------------------------------------------------------------------
    {
        "id": "v3_15_approx_traps_time",
        "title": "4 Approximation Traps & Time Discipline (25–30s)",
        "category": "MODULE 3B • TRAP GUARD",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Approximation easy అని చాలా మంది ఈ 4 common traps లో −0.25 negative marks పోగొట్టుకుంటారు — ఒక్కొక్కటిగా clear గా చూద్దాం.",
                "Approximation చాలా easy అని hurry లో చాలా మంది ఈ four traps లో negative marks పోగొట్టుకుంటారు. ఒక్కొక్కటిగా చూద్దాం.",
                "trap_1", 1.1, "impact"
            ),
            L(
                "Trap 1 — Re-rounding Mid-Chain: చైన్ మధ్యలో పదేపదే round చేయకండి! ప్రతి step లో round చేస్తూ వెళ్తే చిన్న errors add అయి answer మారిపోతుంది — కేవలం start లో ఒక్కసారి మాత్రమే round చేయండి ✓!",
                "Trap one: chain మధ్యలో మళ్ళీ మళ్ళీ round చేయకండి. ప్రతి step లో round చేస్తే చిన్న errors పెరిగి final option miss అవుతుంది. Start లో ఒక్కసారి మాత్రమే clean inputs గా round చేయండి.",
                "trap_1", 1.4
            ),
            L(
                "Trap 2 — Dropping BODMAS Order: Numbers round చేశాక కూడా BODMAS rule మారదు! ముందు Brackets, తర్వాత Division/Multiplication, చివరలోనే Addition/Subtraction చేయాలి.",
                "Trap two: numbers round చేసిన తర్వాత కూడా B O D M A S order మరచిపోయి left to right add చేయకండి. ముందు division అండ్ multiply చేసి, చివరలో add లేదా subtract చేయండి.",
                "trap_2", 1.3, "impact"
            ),
            L(
                "Trap 3 — One-Way Multiplier Bias: 14.6 × 19.6 లో రెండింటినీ పైకి (15 × 20) round చేస్తే రెండు errors కలిసి +5% పెరుగుతాయి — ఒకటి UP చేస్తే ఇంకో factor ని compensate చేయండి!",
                "Trap three: multiplication లో both factors ఒకే direction లో పైకి లేదా కిందికి round చేయకండి. Fourteen point six times nineteen point six ని fifteen times twenty చేస్తే error jump అవుతుంది, balance చేయండి.",
                "trap_3", 1.4, "impact"
            ),
            L(
                "Trap 4 — Forgetting % Means ÷100: 24.9% of 640 అంటే 25% of 640 = 640 ÷ 4 = 160! తొందరలో % sign మర్చిపోయి 25 × 640 వేయకండి!",
                "Trap four: twenty-four point nine percent అంటే quarter, twenty-five times కాదు. Speed tension లో percent symbol miss చేస్తే answer hundred times wrong అవుతుంది.",
                "trap_4", 1.4, "impact"
            ),
            L(
                "Time Discipline: ప్రతి approximation కి 25–30 seconds చాలు; 45 seconds దాటితే ego లేకుండా skip చేయండి. Level 5 Approximation set ఇవాళే solve చేయండి!",
                "Time discipline rule: ప్రతి approximation కి twenty-five to thirty seconds target పెట్టండి. Forty-five seconds దాటితే skip చేసి next easy question తీసుకోండి. Worksheet లో level five set ఇవాళే solve చేయండి.",
                "time_box", 1.5, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 16: BRIDGE 3B -> 3C
    # ------------------------------------------------------------------
    {
        "id": "v3_16_bridge_3c",
        "title": "Module 3B Recap & Entering Mains Module 3C",
        "category": "MODULE 3B → 3C BRIDGE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Awesome! ఇక్కడితో Part 3B Approximation complete అయింది — Friendly swaps, Root gap shortcut, Error balance, అండ్ Option check అన్నీ clear అయ్యాయి.",
                "Great work. Part three B approximation complete అయింది.",
                "done_1", 1.1, "click"
            ),
            L(
                "Companion Worksheet Level 5 లో ఉన్న 8 Approximation questions ని ఈరోజే timed గా solve చేసి confidence చెక్ చేయండి.",
                "Companion worksheet లో level five approximation questions ఇవాళే timed గా solve చేయండి.",
                "done_2", 1.2, "pop"
            ),
            L(
                "ఇప్పుడు final Module 3C (Mains Level) లో అడుగుపెడుతున్నాం: ఇక్కడ Fractional Powers, Surds, Long Chains, 2-step Missing ? ఇంకా 10 Tricks నేర్చుకుంటాం.",
                "ఇప్పుడు final part three C లో Mains level fractional powers, surds, long chains, two-step missing numbers, అండ్ ten traps step by step నేర్చుకుందాం.",
                "next_3c", 1.4, "whoosh"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 17: FRACTIONAL POWERS (WHY ROOT FIRST -> POSITIVE -> NEGATIVE)
    # ------------------------------------------------------------------
    {
        "id": "v3_17_fractional_powers",
        "title": "Module 3C: Fractional & Negative Powers Explained Clearly",
        "category": "MODULE 3C • MAINS INDICES",
        "accent": TEAL,
        "lead": 0.8,
        "tail": 1.6,
        "lines": [
            L(
                "Welcome to Module 3C! Mains లో 27^(2/3) లాంటి power fraction లో చూస్తే చాలా మంది ఆగిపోతారు — కానీ దీని meaning super simple!",
                "Welcome to Module three C. Fractional powers చూసి అస్సలు భయపడకండి, దీని meaning చాలా simple.",
                "concept_parts", 1.1, "piano_note"
            ),
            L(
                "a^(m/n) లో రెండు పనులు ఉన్నాయి: పై number 'm' అంటే Raise Power (పవర్ పెంచు); కింది number 'n' అంటే Take n-th Root (మూలం తీసి number తగ్గించు)!",
                "Power m over n లో top number m అంటే power raise చేయడం, bottom number n అంటే n-th root తీసుకోవడం.",
                "concept_parts", 1.2, "click"
            ),
            L(
                "మరి ముందు Root చేయాలా, లేక Power చేయాలా? Proof చూడండి: 27^(2/3) లో ముందు 27² = 729 చేసి ∛729 వెతకడం చాలా కష్టం! కానీ ముందు ∛27 = 3 చేసి తర్వాత 3² = 9 చేయడం 1 second పని!",
                "ఎప్పుడూ ముందు root తీసి తర్వాత power చేయాలి. Twenty-seven squared seven twenty-nine చేసి cube root వెతకడం కంటే, ముందు cube root of twenty-seven three చేసి square చేయడం nine చాలా easy.",
                "concept_why", 1.4, "pop"
            ),
            L(
                "ఎందుకు ఇది valid? ఎందుకంటే (ⁿ√a)ⁿ = a అవుతుంది కాబట్టి 1/n అనేది మామూలు exponent laws నే follow అవుతుంది.",
                "ఎందుకంటే n-th root of a raised to n gives a. కాబట్టి ordinary exponent laws ఇక్కడా పని చేస్తాయి.",
                "concept_why", 1.1
            ),
            L(
                "ఇప్పుడు Exam Example 1 చూద్దాం: 27^(2/3) + 16^(3/4) = ?",
                "Example one చూడండి: twenty-seven to the two thirds plus sixteen to the three fourths.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 (27^(2/3)): ముందు కింది 3 వల్ల ∛27 = 3, తర్వాత పై 2 వల్ల 3² = 9 ✓!",
                "First term: cube root of twenty-seven is three, three squared equals nine.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "Step 2 (16^(3/4)): కింది 4 వల్ల ⁴√16 = 2 (ఎందుకంటే 2⁴ = 16), తర్వాత పై 3 వల్ల 2³ = 8 ✓! కాబట్టి Sum = 9 + 8 = 17 ✓!",
                "Second term: fourth root of sixteen is two, two cubed equals eight. Total nine plus eight equals seventeen.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "ఇప్పుడు Example 2 (Negative Fractional Power): 32^(−2/5) = ? Minus కనిపించినా భయపడకండి — ముందు minus వదిలేసి root & power చేయండి, చివర్లో 1/ వేసి flip చేయండి!",
                "Example two, negative fractional power: thirty-two to the minus two fifths.",
                "ex2_q", 1.2, "pop"
            ),
            L(
                "Step 1: ⁵√32 = 2 (2⁵ = 32) -> 2² = 4 -> చివరగా minus power కాబట్టి 1 / 4 ✓!",
                "Fifth root of thirty-two is two. Power minus two కాబట్టి one over two squared, equals one fourth.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Example 3 (Flip & Combine): (1/2)⁻³ = fraction ని flip చేసి power positive చేయండి -> 2³ = 8 ✓! ఇంకా 5⁻² × 5⁴ = 5^(−2+4) = 5² = 25 ✓!",
                "Example three: half power minus three ని flip చేస్తే two cubed equals eight. Five power minus two times five power four equals five squared, twenty-five.",
                "ex3_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve చేయండి: 1) 64^(2/3),  2) 81^(3/4).",
                "Pause and try. Question one: sixty-four to the two thirds. Question two: eighty-one to the three fourths.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: ∛64 = 4 (4³ = 64) -> 4² = 16 ✓!",
                "Answer one: cube root of sixty-four is four, four squared equals sixteen.",
                "ans_1", 1.1, "chime"
            ),
            L(
                "Answer 2: ⁴√81 = 3 (3⁴ = 81) -> 3³ = 27 ✓!",
                "Answer two: fourth root of eighty-one is three, three cubed equals twenty-seven.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 18: SURDS & CONJUGATES (WHAT IS A SURD -> 1 RULE AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_18_surds",
        "title": "Surds & Conjugate Pairs: Root Basics From Zero",
        "category": "MODULE 3C • SURDS",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ముందు 'Surd' అంటే ఏంటో clear గా తెలుసుకుందాం: √9 = 3 లేదా √25 = 5 లాగా clean whole number వచ్చేస్తే అది surd కాదు!",
                "ముందు అసలు surd అంటే ఏంటో zero నుండి చూద్దాం. Root nine equals three, root twenty-five equals five లా clean whole number వస్తే అది surd కాదు, normal square root మాత్రమే.",
                "concept_surd", 1.2
            ),
            L(
                "కానీ √2, √3, √5, √12 లాగా exact whole number రాని unfinished roots నే 'Surds' అంటారు. ఇవి messy గా కనిపించినా వీటి 4 rules చాలా easy!",
                "కానీ root two, root three, root five, root twelve లా exact whole number రాకుండా decimal లో ఆగిపోయే roots ని Surds అంటారు. వీటిని solve చేయడానికి four easy tools ఉన్నాయి.",
                "concept_surd", 1.3, "click"
            ),
            L(
                "Rule 1: (√a)² = a. Root ఇంకా Square ఒకదానికొకటి exact opposite — lock ఇంకా key లాగా రెండూ cancel అవుతాయి! ఉదాహరణకు (√7)² = 7 ✓!",
                "Rule one: square root పైన square వస్తే రెండూ cancel అవుతాయి, ఎందుకంటే root అండ్ square exact opposite operations. So root seven squared equals seven.",
                "rule_1", 1.3, "click"
            ),
            L(
                "Rule 2 (Combine Multiply): √a × √b = √(ab). విడివిడిగా √12, √3 exact రాకపోయినా ఒకే roof కింద multiply చేస్తే √(12 × 3) = √36 = 6 ✓!",
                "Rule two: multiply లో separate roots కష్టంగా ఉంటే ఒకే roof కిందకు తెచ్చి multiply చేయండి. Root twelve times root three equals root thirty-six, simple six.",
                "rule_2", 1.4, "pop"
            ),
            L(
                "Rule 3 (Combine Divide): √a ÷ √b = √(a ÷ b). అలాగే √72 ÷ √2 = √(72 ÷ 2) = √36 = 6 ✓!",
                "Rule three: division లో కూడా ఒకే root లోకి తెచ్చి divide చేయండి. Root seventy-two divided by root two equals root thirty-six, six.",
                "rule_3", 1.4, "pop"
            ),
            L(
                "ఇప్పుడు Rule 4 — Conjugate Pair: (√5 + √3) ఇంకా (√5 − √3) లాగా same terms ఉండి మధ్యలో + అండ్ − మాత్రమే మారితే వాటిని Conjugate Pairs అంటారు.",
                "Rule four, conjugate pairs. Same roots ఉండి middle లో plus ఇంకా minus మాత్రమే మారితే వాటిని conjugate pairs అంటారు. ఇవి exam లో favorite trick.",
                "conj_q", 1.3, "click"
            ),
            L(
                "ఇక్కడ మనం ముందే నేర్చుకున్న (a+b)(a−b) = a² − b² apply అవుతుంది! కాబట్టి middle cross terms ఎగిరిపోయి (√5)² − (√3)² మాత్రమే మిగులుతుంది!",
                "ఇక్కడ మనం ముందు నేర్చుకున్న difference of squares identity apply అవుతుంది: root five squared minus root three squared.",
                "conj_s1", 1.3, "click"
            ),
            L(
                "5 − 3 = 2 ✓! చూశారా — ugly roots అన్నీ clean whole number గా మారిపోయాయి!",
                "Five minus three equals two.",
                "conj_ans", 1.3, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve: 1) √98 ÷ √2,  2) (√5 + √3)(√5 − √3).",
                "Pause and try. Question one: root ninety-eight divided by root two. Question two: root five plus root three times root five minus root three.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: √(98 ÷ 2) = √49 = 7 ✓!",
                "Answer one: root of ninety-eight divided by two is root forty-nine, seven.",
                "ans_1", 1.1, "chime"
            ),
            L(
                "Answer 2: (√5)² − (√3)² = 5 − 3 = 2 ✓!",
                "Answer two: five minus three equals two.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 19: MAINS LONG CHAINS (FENCE METHOD -> 1 CHAIN AT A TIME)
    # ------------------------------------------------------------------
    {
        "id": "v3_19_long_chains",
        "title": "Mains Long Chains: The '+ and − Fence Method'",
        "category": "MODULE 3C • MAINS LONG CHAINS",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Mains exam లో పొడవైన 5–6 term chains చూసి beginner panic అవుతారు. దీనికి ఒక powerful trick ఉంది: '+' అండ్ '−' signs ని FENCES లాగా చూడండి!",
                "Mains long chains చూసి చాలా మంది panic అయి skip చేస్తారు. దీనికి ఒక simple beginner trick ఉంది: plus ఇంకా minus signs ని walls లేదా fences లాగా చూడండి.",
                "concept_fence", 1.3
            ),
            L(
                "+ లేదా − దాటి multiplication/division ఎప్పుడూ jump చేయవు! కాబట్టి ప్రతి fence మధ్య ఉన్న block ని విడిగా ఒక చిన్న single number లాగా collapse చేసి చివరలో combine చేయండి.",
                "Plus లేదా minus దాటి multiplication, division ఎప్పుడూ cross అవ్వవు. కాబట్టి ప్రతి block ని independent చిన్న sum లా solve చేసి, చివరలో add లేదా subtract చేయండి.",
                "concept_fence", 1.4, "click"
            ),
            L(
                "Chain 1 చూద్దాం: 2,430 ÷ 18 × 0.4 + 30% of 250 = ? మధ్యలో ఉన్న '+' fence దీన్ని 2 independent blocks గా split చేస్తుంది!",
                "Chain one: two thousand four thirty divided by eighteen times point four, plus thirty percent of two fifty. మధ్యలో plus fence వద్ద split చేయండి.",
                "c1_q", 1.2, "pop"
            ),
            L(
                "Block 1: 2,430 ÷ 18 = 135 -> 135 × 0.4 = 54. Block 2: 30% of 250 = 75. రెండూ ఒకే line లో mixing లేకుండా clean గా వచ్చాయి.",
                "Left block: two four thirty divided by eighteen equals one thirty-five, times point four equals fifty-four. Right block: thirty percent of two fifty equals seventy-five.",
                "c1_s1", 1.4, "click"
            ),
            L(
                "Combine: 54 + 75 = 129 ✓! ఇంత పొడవైన line 2 చిన్న steps లో అయిపోయింది.",
                "Final combine: fifty-four plus seventy-five equals one twenty-nine.",
                "c1_ans", 1.3, "chime"
            ),
            L(
                "Chain 2 చూద్దాం: 7/9 of 1,350 − 5/6 of 840 = ? మధ్యలో '−' fence.",
                "Chain two: seven ninths of thirteen fifty minus five sixths of eight forty. మధ్యలో minus fence ఉంది.",
                "c2_q", 1.2, "pop"
            ),
            L(
                "Left: 1,350÷9 = 150 × 7 = 1,050. Right: 840÷6 = 140 × 5 = 700 -> Answer: 1,050 − 700 = 350 ✓!",
                "Left block ten fifty, right block seven hundred. Subtract చేస్తే answer three fifty.",
                "c2_ans", 1.4, "chime"
            ),
            L(
                "Chain 3 ('of' Inside 'of'): 20% of 50% of 400 = ? ఇక్కడ dangerous trap: 20% + 50% = 70% అని add చేయకూడదు! 'of' అంటే multiply, కాబట్టి ఒకొక్క step చేయండి.",
                "Chain three: twenty percent of fifty percent of four hundred. Beginners జాగ్రత్త: percentages add చేసి seventy percent అనకండి. Right to left ఒక్కో step solve చేయండి.",
                "c3_q", 1.3, "pop"
            ),
            L(
                "ముందు 50% of 400 = 200. తర్వాత 20% of 200 = 40 ✓!",
                "Fifty percent of four hundred is two hundred. Twenty percent of two hundred equals forty.",
                "c3_ans", 1.3, "chime"
            ),
            L(
                "Chain 4 (Denominator Fraction Sum): 1 ÷ (1/2 + 1/3) = ? ముందు bracket లోపల LCM తీసుకోండి: 1/2 + 1/3 = 5/6 -> 1 ÷ (5/6) అంటే invert 6/5 = 1.2 ✓!",
                "Chain four: one divided by half plus one third. Bracket లో five sixths వస్తుంది, invert చేస్తే six fifths equals one point two.",
                "c4_ans", 1.3, "chime"
            ),
            L(
                "Chain 5 (Level 5 Speed): 24% of 850 + 18.5% of 400 = ? 24% of 850 (8.5 × 24 = 204) + 18.5% of 400 (18.5 × 4 = 74) = 278 ✓!",
                "Chain five: twenty-four percent of eight fifty equals two zero four, plus eighteen point five percent of four hundred seventy-four, total two seventy-eight.",
                "c5_ans", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 20: TWO-STEP MISSING NUMBERS (CONCEPT -> SEPARATE TRACES)
    # ------------------------------------------------------------------
    {
        "id": "v3_20_missing_two_step",
        "title": "Two-Step Missing Numbers Inside Percentages",
        "category": "MODULE 3C • MAINS SOLVE FOR ?",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Mains లో question mark పక్కనే కాదు, percentage లోపల కూడా వస్తుంది: ఉదాహరణకు 35% of ? = 70.",
                "Mains లో question mark percentage లోపల వస్తుంది. దీనిని two simple ways లో అర్థం చేసుకోవచ్చు.",
                "concept_m2", 1.1
            ),
            L(
                "Beginner Way (1% Rule): '35% = 70 అయితే, 1% = 70 ÷ 35 = 2! కాబట్టి మొత్తం 100% = 2 × 100 = 200!' ఇంకా Decimal/Fraction Reverse తో ? = 70 ÷ 0.35 = 200.",
                "Thirty-five percent equals seventy అయితే, one percent equals two, సో one hundred percent equals two hundred. లేదా seventy divided by point three five చేస్తే కూడా two hundred వస్తుంది.",
                "concept_m2", 1.3, "click"
            ),
            L(
                "ఇప్పుడు Trace 1 చూద్దాం: 35% of ? = 1,260 ÷ 18.",
                "Trace one: thirty-five percent of question mark equals twelve sixty divided by eighteen.",
                "ex1_q", 1.1, "pop"
            ),
            L(
                "Step 1 — Right side solve: 1,260 ÷ 18 = 70. సో 35% of ? = 70.",
                "Step one, twelve sixty divided by eighteen equals seventy.",
                "ex1_s1", 1.2, "click"
            ),
            L(
                "Step 2 — 35% = 70 -> 1% = 2 -> 100% = 200 ✓! (లేదా 70 ÷ 0.35 = 7,000 ÷ 35 = 200).",
                "Step two, seventy divided by point three five equals two hundred.",
                "ex1_ans", 1.3, "chime"
            ),
            L(
                "Trace 2 (Fraction Flip): 12.5% of ? = 3/8 of 640.",
                "Trace two: twelve point five percent of question mark equals three eighths of six forty.",
                "ex2_q", 1.1, "pop"
            ),
            L(
                "Step 1: Right side = 3 × (640 ÷ 8) = 3 × 80 = 240. Left side 12.5% = 1/8 కాబట్టి (1/8) × ? = 240.",
                "Step one: right side three eighths of six forty equals two forty. Twelve point five percent అంటే one eighth.",
                "ex2_s1", 1.2, "click"
            ),
            L(
                "Step 2 — ×8 తో flip చేయండి: ? = 240 × 8 = 1,920 ✓!",
                "Step two: two forty times eight equals nineteen twenty.",
                "ex2_ans", 1.3, "chime"
            ),
            L(
                "Bonus Level 5 Trace 3: 40% of 750 + ? = 3/5 of 900 -> 300 + ? = 540 -> ? = 240 ✓!",
                "Trace three: forty percent of seven fifty three hundred plus question mark equals three fifths of nine hundred, five forty. Answer two forty.",
                "ex3_ans", 1.3, "pop"
            ),
            L(
                "Bonus Trace 4 & 5: (72 ÷ 0.4) × ? = 900 -> 180 × ? = 900 -> ? = 5 ✓! ఇంకా 2^? × 8² = 2¹³ -> 8² = (2³)² = 2⁶ కాబట్టి ? = 13 − 6 = 7 ✓!",
                "Trace four: seventy-two divided by point four one eighty, nine hundred divided by one eighty equals five. Trace five: eight squared అంటే two power six, సో thirteen minus six equals seven.",
                "ex4_ans", 1.4, "chime"
            ),
            L(
                "15-second PAUSE & TRY! Solve: 1) 20% of ? = 3/5 of 250,  2) ? ÷ 15 = 25% of 360 − 30.",
                "Pause and try. Question one: twenty percent of question mark equals three fifths of two fifty. Question two: question mark divided by fifteen equals twenty-five percent of three sixty minus thirty.",
                "pause_try", 10.5, "pop"
            ),
            L(
                "Answer 1: 3/5 × 250 = 150. 20% = 150 (1/5 × ? = 150) -> ? = 150 × 5 = 750 ✓!",
                "Answer one: one fifth equals one fifty, so question mark equals seven fifty.",
                "ans_1", 1.2, "chime"
            ),
            L(
                "Answer 2: 25% of 360 = 90 -> 90 − 30 = 60 -> ? ÷ 15 = 60 -> ? = 60 × 15 = 900 ✓!",
                "Answer two: ninety minus thirty is sixty, times fifteen equals nine hundred.",
                "ans_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 21: ALL 10 TRAPS — ONLY 2 PER SCREEN, WRONG FIRST -> FIX NEXT
    # ------------------------------------------------------------------
    {
        "id": "v3_21_traps_ten_3c",
        "title": "10 Advanced Simplification Traps (2 at a Time)",
        "category": "MODULE 3C • FULL TRAP SHIELD",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "ఇప్పుడు beginners ఎక్కువగా −0.25 lose అయ్యే 10 traps ని 2-2 చొప్పున neat గా చూద్దాం — ముందు తప్పు ఎక్కడ జరుగుతుందో, తర్వాత correct fix ఏంటో చూద్దాం.",
                "ఇప్పుడు marks lose అయ్యే top ten traps ని two at a time clear గా చూద్దాం.",
                "intro", 1.0
            ),
            L(
                "Traps 1 & 2 చూద్దాం — Q1: 12 − 3 × 4 + 2 (కొందరు 12−3=9×4+2=38 రాస్తారు ❌), Q2: 1/4 of 1/2 of 200 (కొందరు add చేసి 150 వేస్తారు ❌).",
                "Trap one and two చూడండి. Twelve minus three times four plus two చాలా మంది thirty-eight రాస్తారు. అలాగే quarter of half of two hundred లో add చేసి one fifty రాస్తారు.",
                "t12_w", 1.2, "impact"
            ),
            L(
                "Correct Fix: Q1 లో × ముందు -> 12 − 12 + 2 = 2 ✓! Q2 లో ప్రతి 'of' multiply -> (1/4 × 1/2) × 200 = 1/8 × 200 = 25 ✓!",
                "Right answer: first one లో multiply first కాబట్టి answer two. Second one లో ప్రతి 'of' multiply కాబట్టి one eighth of two hundred equals twenty-five.",
                "t12_r", 1.3, "chime"
            ),
            L(
                "Traps 3 & 4 — Q3: 20% of 50% of 400 (70% కాదు ❌), Q4: 0.1 × 0.1 × 0.1 (0.1 కాదు ❌).",
                "Trap three and four. Twenty percent of fifty percent of four hundred, seventy percent కాదు. Point one cubed, point one కాదు.",
                "t34_w", 1.2, "impact"
            ),
            L(
                "Fix: 50% of 400 = 200 -> 20% of 200 = 40 ✓! ఇంకా 0.1 × 0.1 × 0.1 లో మొత్తం 3 decimal places -> 0.001 ✓!",
                "Right answer: twenty percent of two hundred equals forty. Point one cubed has three decimal places, zero point zero zero one.",
                "t34_r", 1.3, "chime"
            ),
            L(
                "Traps 5 & 6 — Q5: √(16 + 9) ని విడగొట్టి 4 + 3 = 7 రాయకండి ❌! Q6: (3 + 4)² ని 3² + 4² = 25 అనుకోకండి ❌!",
                "Trap five and six. Square root of sixteen plus nine ని split చేసి seven అనకండి. Three plus four whole squared ని twenty-five అనుకోకండి.",
                "t56_w", 1.2, "impact"
            ),
            L(
                "Fix: √ కింద ఉన్న '+' ముందు add చేయాలి -> √25 = 5 ✓! (3 + 4)² = 7² = 49 ✓ (2ab = 24 miss అవ్వకూడదు!).",
                "Right answer: root twenty-five equals five. Seven squared equals forty-nine.",
                "t56_r", 1.3, "chime"
            ),
            L(
                "Traps 7 & 8 — Q7: 100 ÷ 0.5 (సగం చేసి 50 వేయకండి ❌!), Q8: 10 + 20 ÷ 5 × 2 − 4 (ముందు 5×2=10 చేసి 8 వేయకండి ❌!).",
                "Trap seven and eight. Hundred divided by point five ని fifty అనకండి. Ten plus twenty divided by five times two minus four లో five times two ముందు చేయకండి.",
                "t78_w", 1.2, "impact"
            ),
            L(
                "Fix: 100 ÷ 0.5 = 1,000 ÷ 5 = 200 ✓! Q8 లో Left-to-Right -> (20 ÷ 5) × 2 = 4 × 2 = 8 -> 10 + 8 − 4 = 14 ✓!",
                "Right answer: hundred divided by point five equals two hundred. Left to right order తో twenty divided by five four, times two eight, ten plus eight minus four equals fourteen.",
                "t78_r", 1.3, "chime"
            ),
            L(
                "Traps 9 & 10 — Q9: 2⁻² ని −4 అనుకోకండి ❌! Q10: Number '=' దాటి అవతలికి వెళ్తే same sign ఉంచకండి ❌!",
                "Trap nine and ten. Two power minus two equals minus four కాదు. Equals దాటి term వెళ్ళినప్పుడు same sign ఉంచకూడదు.",
                "t90_w", 1.2, "impact"
            ),
            L(
                "Fix: 2⁻² = 1 / 2² = 1/4 ✓! ఇంకా '=' దాటితే తప్పనిసరిగా + ⟷ − మరియు × ⟷ ÷ flip అవుతుంది ✓!",
                "Right answer: two power minus two equals one fourth. Equals దాటితే signs opposite అవుతాయి.",
                "t90_r", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 22: EXAM PACE & SKIPPING DISCIPLINE (PROGRESSIVE)
    # ------------------------------------------------------------------
    {
        "id": "v3_22_time_plan",
        "title": "Exam Attempt Timing & 45-Second Skip Discipline",
        "category": "MODULE 3C • REAL EXAM PACE",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Prelims లో మనకి total 20 minutes లో 35 questions ఉంటాయి — అంటే ఒక్కో question కి average 34 seconds మాత్రమే! కాబట్టి speed selection చాలా important.",
                "Prelims exam లో total twenty minutes లో thirty-five questions solve చేయాలి, అంటే average thirty-four seconds మాత్రమే. కాబట్టి ఏ question ముందు pick చేయాలో తెలియాలి.",
                "pace_1", 1.2
            ),
            L(
                "మీ target timing: Approximation కి 25–30 seconds, ఇంకా Simplification కి 30–40 seconds లో finish చేయాలి. Section open అవ్వగానే వీటిని ముందు pick చేయండి!",
                "Approximation కి twenty-five to thirty seconds, simplification కి thirty to forty seconds target పెట్టండి. Section start అవ్వగానే easiest marks ఇక్కడే ఉంటాయి.",
                "pace_2", 1.3, "click"
            ),
            L(
                "ఆ తర్వాత Number Series, Quadratic Equations పూర్తి చేసి, చివరగా lengthy Arithmetic word problems అండ్ DI కి వెళ్ళండి — అప్పుడు mind stress లేకుండా score పెరుగుతుంది.",
                "ఆ తర్వాత number series, quadratic equations, చివరలో lengthy arithmetic ఇంకా D I చేయండి. ఈ order వల్ల exam tension తగ్గి accuracy పెరుగుతుంది.",
                "pace_3", 1.2, "click"
            ),
            L(
                "Golden Cutoff Rule: ఏ question అయినా 45 seconds దాటితే ego లేకుండా వెంటనే skip చేయండి! Wrong tick వేస్తే −0.25 పోతుంది, ego తో stick అయితే 3–4 easy marks పోతాయి.",
                "Forty-five seconds దాటితే ego లేకుండా వెంటనే skip చేయండి. Wrong guess చేస్తే minus point two five, అక్కడే stuck అయితే easy questions time miss అవుతుంది.",
                "cutoff_1", 1.4, "impact"
            ),
            L(
                "ఈ fast blocks లో మీరు save చేసిన extra seconds ని DI caselets ఇంకా Arithmetic పై పెడితే మీ percentile top లోకి వెళ్తుంది!",
                "ఈ fast blocks లో save చేసిన buffer seconds ని D I అండ్ arithmetic పై వాడితే మీ final percentile top లోకి వెళ్తుంది.",
                "cutoff_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 23: 5 MASTERY GATES (ONE BY ONE)
    # ------------------------------------------------------------------
    {
        "id": "v3_23_mastery_gates",
        "title": "5 Mastery Gates & Companion Worksheet (100 Qs)",
        "category": "MODULE 3C • WORKSHEET GATES (100 Qs)",
        "accent": TEAL,
        "lead": 0.7,
        "tail": 1.6,
        "lines": [
            L(
                "Video 4 కి వెళ్ళే ముందు మీ 100-Question Companion Worksheet లో ఈ 5 Mastery Gates pass అవ్వండి — rush లేకుండా step-by-step concept method తోనే solve చేయండి.",
                "Video four కి వెళ్ళే ముందు మీ one hundred questions companion worksheet లో ఈ five mastery gates pass అవ్వాలి. Answer చెయ్యడమే కాదు, correct method తో fast గా చెయ్యాలి.",
                "g1", 1.2, "click"
            ),
            L(
                "Gate 1 (Level 1 Basics): 20 లో కనీసం 18 correct. Gate 2 (Level 2 Exam Methods): 30 లో కనీసం 26 correct — ఇవి మీ speed base ని build చేస్తాయి.",
                "Level one basics లో eighteen out of twenty. Level two exam methods లో twenty-six out of thirty score చేయాలి. ఇవి మీ real foundation.",
                "g2", 1.3, "pop"
            ),
            L(
                "Gate 3 (Level 3 Tough & Missing ?): 20 లో ≥ 16. Gate 4 (Level 4 Traps): 10 లో ≥ 9. Gate 5 (Timed Test): 15 minutes లో ≥ 17/20!",
                "Level three tough లో sixteen out of twenty, level four traps లో nine out of ten, ఇంకా level five timed test లో fifteen minutes లో seventeen out of twenty రావాలి.",
                "g3", 1.4, "pop"
            ),
            L(
                "ఒకవేళ ఏ gate అయినా miss అయితే భయపడకండి — ఆ particular weak concept video clip ని మళ్ళీ చూసి, 2 extra days practice చేసి మళ్ళీ ఆ gate ని clear చేయండి.",
                "ఏ gate లో అయినా తక్కువ వస్తే అస్సలు discourage అవ్వకండి. ఆ concept section మళ్ళీ చూసి, two extra days practice చేసి clear చేయండి.",
                "honest_1", 1.3, "click"
            ),
            L(
                "పూర్తి exam confidence కోసం ఈ 5 levels తో పాటు daily 15-minute calculation drills మరియు sectional mock tests తప్పనిసరిగా రాయండి!",
                "Complete confidence కోసం daily fifteen minutes practice ఇంకా sectional mock tests కూడా తప్పనిసరిగా attempt చేయండి.",
                "honest_2", 1.4, "chime"
            ),
        ],
    },

    # ------------------------------------------------------------------
    # SCENE 24: 10-DAY PLAN, CARDS, V4 PREVIEW & END CARD
    # ------------------------------------------------------------------
    {
        "id": "v3_24_plan_and_outro",
        "title": "10-Day Study Plan, Mistake Log & Next Video 4",
        "category": "MODULE 3C • ACTION PLAN & OUTRO",
        "accent": GOLD,
        "lead": 0.7,
        "tail": 10.0,
        "lines": [
            L(
                "ఈ Video 3 పూర్తిగా master చేయడానికి 10-Day Study Plan follow అవ్వండి. Days 1–3: Part 3A + Worksheet Levels 1 & 2.",
                "Ten-day plan step by step follow అవ్వండి. Days one to three, part three A అండ్ levels one and two.",
                "d1", 1.1, "pop"
            ),
            L(
                "Days 4–6: Part 3B + Approximation Set. Days 7–8: Part 3C Advanced + Levels 3 & 4.",
                "Days four to six, part three B అండ్ approximation set. Days seven and eight, part three C advanced అండ్ levels three and four.",
                "d2", 1.2, "click"
            ),
            L(
                "Day 9: Full Mixed Revision & Error Log review. Day 10: 15-Minute Timed Mastery Test (≥17/20)!",
                "Day nine, full mixed revision. Day ten, fifteen-minute timed mastery test.",
                "d3", 1.2, "click"
            ),
            L(
                "రోజూ 10 minutes మీ Video 2 flash cards revise చేయండి, ఇంకా Mistake Notebook లో Question, మీ Answer, Right Answer, అండ్ Reason (Memory/Method/Careless) రాయండి.",
                "రోజూ ten minutes మీ Video two flash cards refresh చేయండి. Mistake notebook లో ప్రతి తప్పుకి question, your answer, right answer, ఇంకా reason note చేయండి.",
                "cards", 1.3
            ),
            L(
                "Next Video 4 లో మనం Number Series pattern mastery start చేస్తాం — అక్కడ మీ squares, cubes ఇంకా calculation speed అన్నీ shine అవుతాయి!",
                "Next video, Video four లో మనం Number Series start చేస్తాం. అక్కడ మీ squares, cubes ఇంకా speed బాగా shine అవుతాయి.",
                "next_v4", 1.3, "chime"
            ),
            L(
                "Companion Worksheet లోని 100 questions download చేసి ఇవాళే step by step start చేయండి. Take care — Video 4 లో కలుద్దాం!",
                "One hundred questions companion worksheet తీసుకొని ఇవాళే step by step start చేయండి. Take care, Video four లో కలుద్దాం.",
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
