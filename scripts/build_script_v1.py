import json
import os
import re

# Builds src/IBPSVideo1/script.json
# Strictly faithful to the revised 2026 IBPS PO Video 1 script (zero invented facts/numbers/dates).
# Voice: te-IN-MohanNeural, natural conversational Telugu + English
# Subtitles ("sub"): numeric digits (e.g. 30, 48,480, 0.25, 20%)
# Speech ("tts"): ALL numbers & symbols in English only

SCENES = [
  {
    "id": "s01",
    "title": "Cold Open: One Exam, 30 Years",
    "category": "INTRODUCTION",
    "accent": "#0D9488",
    "lead": 1.8,
    "tail": 2.2,
    "lines": [
      {
        "cue": "breath",
        "pause": 3.0,
        "sub": "ఒక slow breath తీసుకోండి. ఈ రోజు మీరు అస్సలు hurry అవ్వాల్సిన అవసరం లేదు.",
        "tts": "ఒక slow breath తీసుకోండి. ఈ రోజు మీరు అస్సలు hurry అవ్వాల్సిన అవసరం లేదు."
      },
      {
        "cue": "skyline",
        "pause": 1.3,
        "sub": "ప్రతి ఏడాది lakhs of students IBPS PO exam రాస్తారు. కానీ అందులో చాలా తక్కువ మందికి మాత్రమే job వస్తుంది.",
        "tts": "ప్రతి ఏడాది lakhs of students I B P S P O exam రాస్తారు. కానీ అందులో చాలా తక్కువ మందికి మాత్రమే job వస్తుంది."
      },
      {
        "cue": "bank_push",
        "pause": 1.3,
        "sub": "దీనికి reason talent తక్కువ ఉండటం చాలా అరుదు. ఒక clear plan, సరైన order లో నేర్చుకోవడం, ఇంకా regular practice ఉండటమే difference.",
        "tts": "దీనికి reason talent తక్కువ ఉండటం చాలా అరుదు. ఒక clear plan, సరైన order లో నేర్చుకోవడం, ఇంకా regular practice ఉండటమే difference."
      },
      {
        "cue": "title_zoom",
        "pause": 1.2,
        "sfx": "whoosh",
        "sub": "ఈ playlist లో, నేను మిమ్మల్ని పూర్తిగా zero నుండి advanced level వరకు తీసుకెళ్తాను — step by step, చాలా simple words లో.",
        "tts": "ఈ playlist లో, నేను మిమ్మల్ని పూర్తిగా zero నుండి advanced level వరకు తీసుకెళ్తాను, step by step, చాలా simple words లో."
      },
      {
        "cue": "title_zoom",
        "pause": 1.6,
        "sub": "ఈ series పూర్తి అయ్యేసరికి, ఒక tough question కూడా మీకు చాలా easy అనిపిస్తుంది. Let us begin.",
        "tts": "ఈ series పూర్తి అయ్యేసరికి, ఒక tough question కూడా మీకు చాలా easy అనిపిస్తుంది. Let us begin."
      }
    ]
  },
  {
    "id": "s02",
    "title": "Welcome & The 5-Level Playlist Promise",
    "category": "YOUR JOURNEY",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "intro_cards",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "Welcome. మనం start చేసే ముందు, ఈ playlist మీకు ఎలా help చేస్తుందో clear గా చెప్తాను.",
        "tts": "Welcome. మనం start చేసే ముందు, ఈ playlist మీకు ఎలా help చేస్తుందో clear గా చెప్తాను."
      },
      {
        "cue": "intro_cards",
        "pause": 1.0,
        "sub": "ప్రతి topic ని మనం 5 చిన్న levels లో step by step నేర్చుకుంటాం.",
        "tts": "ప్రతి topic ని మనం five చిన్న levels లో step by step నేర్చుకుంటాం."
      },
      {
        "cue": "lvl1",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Level 1 అంటే basics. మీరు ఆ topic ని ఇంతకుముందు ఎప్పుడూ చూడనట్టుగా, పూర్తిగా zero నుండి start చేస్తాం.",
        "tts": "Level one అంటే basics. మీరు ఆ topic ని ఇంతకుముందు ఎప్పుడూ చూడనట్టుగా, పూర్తిగా zero నుండి start చేస్తాం."
      },
      {
        "cue": "lvl2",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Level 2 అంటే normal exam level — అంటే Prelims లో మీరు చూసే standard question types.",
        "tts": "Level two అంటే normal exam level, అంటే Prelims లో మీరు చూసే standard question types."
      },
      {
        "cue": "lvl3",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Level 3 అంటే tough level — Mains లో మీరు చూసే high-level questions.",
        "tts": "Level three అంటే tough level, Mains లో మీరు చూసే high level questions."
      },
      {
        "cue": "lvl4",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Level 4 అంటే trap level. Students ని marks lose చేయించేలా డిజైన్ చేసిన questions ఇవి.",
        "tts": "Level four అంటే trap level. Students ని marks lose చేయించేలా design చేసిన questions ఇవి."
      },
      {
        "cue": "lvl4",
        "pause": 1.1,
        "sub": "ప్రతి trap నుండి ఎలా తప్పించుకోవాలో నేను మీకు clear గా చూపిస్తాను.",
        "tts": "ప్రతి trap నుండి ఎలా తప్పించుకోవాలో నేను మీకు clear గా చూపిస్తాను."
      },
      {
        "cue": "lvl5",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Level 5 అంటే speed. మీ accuracy తగ్గకుండా time సేవ్ చేసే short methods ఇక్కడ నేర్చుకుంటాం.",
        "tts": "Level five అంటే speed. మీ accuracy తగ్గకుండా time save చేసే short methods ఇక్కడ నేర్చుకుంటాం."
      },
      {
        "cue": "journey_bar",
        "pause": 1.1,
        "sub": "మీరు ప్రతి video ని ఇదే order లో follow అయితే, అన్ని concepts ఇంకా అన్ని question patterns మీకు సులభంగా వచ్చేస్తాయి.",
        "tts": "మీరు ప్రతి video ని ఇదే order లో follow అయితే, అన్ని concepts ఇంకా అన్ని question patterns మీకు easy గా వచ్చేస్తాయి."
      },
      {
        "cue": "goals_4",
        "pause": 0.9,
        "sfx": "pop",
        "sub": "ఈ first video లో మనం ముఖ్యంగా 4 పనులు చేయబోతున్నాం.",
        "tts": "ఈ first video లో మనం mainly four పనులు చేయబోతున్నాం."
      },
      {
        "cue": "goals_4",
        "pause": 1.0,
        "sub": "First, IBPS PO exam అంటే ఏంటి, అండ్ job ఎలా ఉంటుందో అర్థం చేసుకుంటాం.",
        "tts": "First, I B P S P O exam అంటే ఏంటి, అండ్ job ఎలా ఉంటుందో అర్థం చేసుకుంటాం."
      },
      {
        "cue": "goals_4",
        "pause": 1.0,
        "sub": "Second, job roles, promotion path ఇంకా monthly salary ఎలా ఉంటాయో చూస్తాం.",
        "tts": "Second, job roles, promotion path ఇంకా monthly salary ఎలా ఉంటాయో చూస్తాం."
      },
      {
        "cue": "goals_4",
        "pause": 1.0,
        "sub": "Third, Prelims అండ్ Mains full syllabus ని mark by mark detail గా analyse చేస్తాం.",
        "tts": "Third, Prelims అండ్ Mains full syllabus ని mark by mark detail గా analyse చేస్తాం."
      },
      {
        "cue": "goals_4",
        "pause": 1.3,
        "sub": "Fourth, ఎక్కడ నుండి start చేయాలో decide చేసి, ఒక big question కి answer చెప్తాను: Maths ని first subject గా తీసుకోవడం right ఏనా? Notebook తీసుకోండి, let us go.",
        "tts": "Fourth, ఎక్కడ నుండి start చేయాలో decide చేసి, ఒక big question కి answer చెప్తాను: Maths ని first subject గా తీసుకోవడం right ఏనా? Notebook తీసుకోండి, let us go."
      }
    ]
  },
  {
    "id": "s03",
    "title": "What is IBPS PO? Participating Banks & Eligibility",
    "category": "EXAM BASICS",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "expand_ibps",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "First, అసలు IBPS అంటే ఏంటి? IBPS అంటే Institute of Banking Personnel Selection.",
        "tts": "First, అసలు I B P S అంటే ఏంటి? I B P S అంటే Institute of Banking Personnel Selection."
      },
      {
        "cue": "expand_ibps",
        "pause": 1.1,
        "sub": "ఇది చాలా banks కోసం recruitment exams కండక్ట్ చేసే ఒక independent body. అంటే మీరు ఒక exam రాస్తే, చాలా banks మిమ్మల్ని select చేసుకోవచ్చు.",
        "tts": "ఇది చాలా banks కోసం recruitment exams conduct చేసే ఒక independent body. అంటే మీరు ఒక exam రాస్తే, చాలా banks మిమ్మల్ని select చేసుకోవచ్చు."
      },
      {
        "cue": "po_meaning",
        "pause": 1.0,
        "sfx": "click",
        "sub": "PO అంటే Probationary Officer. ఇది bank లో ఒక entry-level officer post.",
        "tts": "P O అంటే Probationary Officer. ఇది bank లో ఒక entry level officer post."
      },
      {
        "cue": "po_meaning",
        "pause": 1.1,
        "sub": "Probationary అంటే సింపుల్ గా మీరు ముందు ఒక training period లో పని చేసి, ఆ తర్వాత full officer గా confirm అవుతారు అని అర్థం.",
        "tts": "Probationary అంటే simple గా మీరు ముందు ఒక training period లో పని చేసి, ఆ తర్వాత full officer గా confirm అవుతారు అని అర్థం."
      },
      {
        "cue": "banks_arrows",
        "pause": 0.9,
        "sfx": "pop",
        "sub": "మరి ఏ ఏ banks? IBPS PO అనేది participating public sector banks కోసం.",
        "tts": "మరి ఏ ఏ banks? I B P S P O అనేది participating public sector banks కోసం."
      },
      {
        "cue": "banks_arrows",
        "pause": 1.1,
        "sub": "గత years లో ఇందులో Bank of Baroda, Bank of India, Canara Bank, Punjab National Bank, Union Bank of India, Indian Bank, UCO Bank ఇంకా మరికొన్ని banks ఉన్నాయి.",
        "tts": "గత years లో ఇందులో Bank of Baroda, Bank of India, Canara Bank, Punjab National Bank, Union Bank of India, Indian Bank, U C O Bank ఇంకా మరికొన్ని banks ఉన్నాయి."
      },
      {
        "cue": "banks_arrows",
        "pause": 1.0,
        "sub": "ప్రతి year exact list మారవచ్చు, కాబట్టి ఎప్పుడూ official notification check చేయండి.",
        "tts": "ప్రతి year exact list మారవచ్చు, కాబట్టి ఎప్పుడూ official notification check చేయండి."
      },
      {
        "cue": "sbi_diff",
        "pause": 1.1,
        "sfx": "click",
        "sub": "ఒక విషయం note చేయండి. SBI PO అనేది వేరే exam, దానిని State Bank of India సొంతంగా నిర్వహిస్తుంది. IBPS PO అంటే SBI PO కాదు.",
        "tts": "ఒక విషయం note చేయండి. S B I P O అనేది వేరే exam, దానిని State Bank of India సొంతంగా conduct చేస్తుంది. I B P S P O అంటే S B I P O కాదు."
      },
      {
        "cue": "sbi_diff",
        "pause": 1.0,
        "sub": "కానీ pattern చాలా similar గా ఉంటుంది కాబట్టి చాలా మంది students రెండింటికీ కలిపి prepare అవుతారు.",
        "tts": "కానీ pattern చాలా similar గా ఉంటుంది కాబట్టి చాలా మంది students రెండింటికీ కలిపి prepare అవుతారు."
      },
      {
        "cue": "eligibility",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "ఎవరు apply చేయగలరు? ఏ subject లోనైనా degree పూర్తి చేసిన graduate apply చేయొచ్చు. సాధారణ age limit 20 నుండి 30 years.",
        "tts": "ఎవరు apply చేయగలరు? ఏ subject లోనైనా degree complete చేసిన graduate apply చేయొచ్చు. Normal age limit twenty నుండి thirty years."
      },
      {
        "cue": "eligibility",
        "pause": 1.1,
        "sub": "Reserved categories కి rules ప్రకారం age relaxation ఉంటుంది. Notification లోని conditions match అయ్యే Indian citizens ఈ exam రాయొచ్చు.",
        "tts": "Reserved categories కి rules ప్రకారం age relaxation ఉంటుంది. Notification లోని conditions match అయ్యే Indian citizens ఈ exam రాయొచ్చు."
      },
      {
        "cue": "eligibility",
        "pause": 1.2,
        "sub": "గుర్తుంచుకోవాల్సిన main విషయం: మీకు special degree అవసరం లేదు. ఏ field లో graduate అయినా ఇది crack చేయగలరు — మీకు కావాల్సింది preparation మాత్రమే.",
        "tts": "గుర్తుంచుకోవాల్సిన main విషయం: మీకు special degree అవసరం లేదు. ఏ field లో graduate అయినా ఇది crack చేయగలరు, మీకు కావాల్సింది preparation మాత్రమే."
      }
    ]
  },
  {
    "id": "s04",
    "title": "Bank Exam Family & The Career Ladder",
    "category": "CAREER & GROWTH",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "family_map",
        "pause": 0.9,
        "sfx": "pop",
        "sub": "ఇప్పుడు jobs గురించి మాట్లాడుకుందాం. IBPS చాలా exams నిర్వహిస్తుంది.",
        "tts": "ఇప్పుడు jobs గురించి మాట్లాడుకుందాం. I B P S చాలా exams conduct చేస్తుంది."
      },
      {
        "cue": "family_map",
        "pause": 1.1,
        "sub": "IBPS PO అనేది officer-level entry కోసం. IBPS SO అనేది IT, Law, Agriculture, HR, అండ్ Marketing లాంటి Specialist Officers కోసం.",
        "tts": "I B P S P O అనేది officer level entry కోసం. I B P S S O అనేది I T, Law, Agriculture, H R, అండ్ Marketing లాంటి Specialist Officers కోసం."
      },
      {
        "cue": "family_map",
        "pause": 1.1,
        "sub": "IBPS Clerk అంటే customer service associates కోసం. అండ్ IBPS RRB అంటే Regional Rural Banks లో officer ఇంకా clerk posts కోసం.",
        "tts": "I B P S Clerk అంటే customer service associates కోసం. అండ్ I B P S R R B అంటే Regional Rural Banks లో officer ఇంకా clerk posts కోసం."
      },
      {
        "cue": "family_po",
        "pause": 1.1,
        "sfx": "click",
        "sub": "మన playlist మొత్తం IBPS PO కోసం — ఇది public sector banks లో officer గా అడుగుపెట్టే main gate.",
        "tts": "మన playlist మొత్తం I B P S P O కోసం, ఇది public sector banks లో officer గా enter అయ్యే main gate."
      },
      {
        "cue": "probation",
        "pause": 1.0,
        "sub": "సరే, exam crack చేసిన తర్వాత మీరు ఏమవుతారు? మీరు Probationary Officer గా join అవుతారు.",
        "tts": "సరే, exam crack చేసిన తర్వాత మీరు ఏమవుతారు? మీరు Probationary Officer గా join అవుతారు."
      },
      {
        "cue": "probation",
        "pause": 1.1,
        "sub": "Probation period లో మీరు bank training తీసుకుంటూ branch operations, customer service, deposits ఇంకా loans లాంటి వేర్వేరు పనులు నేర్చుకుంటారు.",
        "tts": "Probation period లో మీరు bank training తీసుకుంటూ branch operations, customer service, deposits ఇంకా loans లాంటి different areas లో work చేస్తారు."
      },
      {
        "cue": "probation",
        "pause": 1.0,
        "sub": "Probation length bank ని బట్టి మారుతుంది, కానీ common గా around 2 years ఉంటుంది.",
        "tts": "Probation length bank ని బట్టి మారుతుంది, కానీ common గా around two years ఉంటుంది."
      },
      {
        "cue": "scale1",
        "pause": 1.0,
        "sfx": "click",
        "sub": "దీనిని success గా పూర్తి చేసిన తర్వాత, మీరు Assistant Manager గా confirm అవుతారు. దీనిని Scale 1 అంటారు.",
        "tts": "దీనిని success గా complete చేసిన తర్వాత, మీరు Assistant Manager గా confirm అవుతారు. దీనిని Scale One అంటారు."
      },
      {
        "cue": "scale2",
        "pause": 0.9,
        "sub": "ఆ తర్వాత time, మీ performance, ఇంకా bank promotion process తో career ladder పైకి open అవుతుంది. Scale 2, Manager.",
        "tts": "ఆ తర్వాత time, మీ performance, ఇంకా bank promotion process తో career ladder పైకి open అవుతుంది. Scale Two, Manager."
      },
      {
        "cue": "scale3",
        "pause": 0.8,
        "sub": "Scale 3, Senior Manager.",
        "tts": "Scale Three, Senior Manager."
      },
      {
        "cue": "scale4",
        "pause": 0.8,
        "sub": "Scale 4, Chief Manager.",
        "tts": "Scale Four, Chief Manager."
      },
      {
        "cue": "scale5",
        "pause": 0.9,
        "sub": "Scale 5, Assistant General Manager.",
        "tts": "Scale Five, Assistant General Manager."
      },
      {
        "cue": "scale67",
        "pause": 1.0,
        "sub": "అండ్ దాని పైన Deputy General Manager ఇంకా General Manager positions ఉంటాయి.",
        "tts": "అండ్ దాని పైన Deputy General Manager ఇంకా General Manager positions ఉంటాయి."
      },
      {
        "cue": "timeline_note",
        "pause": 1.1,
        "sub": "Promotion speed అనేది bank, vacancies అండ్ మీ performance మీద depend అవుతుంది కాబట్టి ఎవరూ exact timeline promise చేయలేరు. కానీ path clear గా అండ్ stable గా ఉంటుంది.",
        "tts": "Promotion speed అనేది bank, vacancies అండ్ మీ performance మీద depend అవుతుంది కాబట్టి ఎవరూ exact timeline promise చేయలేరు. కానీ path clear గా అండ్ stable గా ఉంటుంది."
      },
      {
        "cue": "duties",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "Job లో మీరు అసలు ఏం చేస్తారు? Customers కి help చేయడం, branch operations నడపడం, loans ఇంకా credit decisions handle చేయడం చేస్తారు.",
        "tts": "Job లో మీరు అసలు ఏం చేస్తారు? Customers కి help చేయడం, branch operations నడపడం, loans ఇంకా credit decisions handle చేయడం చేస్తారు."
      },
      {
        "cue": "duties",
        "pause": 1.3,
        "sub": "New deposits తీసుకురావడం, govt schemes కి support ఇవ్వడం, కొంత కాలానికి ఒక team లేదా branch ని manage చేస్తారు. ఇది కేవలం job కాదు — banking లో ఒక leadership career.",
        "tts": "New deposits తీసుకురావడం, government schemes కి support ఇవ్వడం, కొంత కాలానికి ఒక team లేదా branch ని manage చేస్తారు. ఇది కేవలం job కాదు, banking లో ఒక leadership career."
      }
    ]
  },
  {
    "id": "s05",
    "title": "Salary Structure, Gross & Benefits",
    "category": "PAYSLIP BREAKDOWN",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "payslip_intro",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "ఇప్పుడు డబ్బుల గురించి చాలా honest గా, simple గా మాట్లాడుకుందాం.",
        "tts": "ఇప్పుడు డబ్బుల గురించి చాలా honest గా, simple గా మాట్లాడుకుందాం."
      },
      {
        "cue": "basic_pay",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "చాలా sources చెప్పే pay scale ప్రకారం, ఒక IBPS PO starting basic pay నెలకు about ₹48,480 ఉంటుంది.",
        "tts": "చాలా sources చెప్పే pay scale ప్రకారం, ఒక I B P S P O starting basic pay నెలకు about forty eight thousand four hundred and eighty rupees ఉంటుంది."
      },
      {
        "cue": "allowances",
        "pause": 1.1,
        "sfx": "click",
        "sub": "దీని పైన మీకు Dearness Allowance, Special Allowance, City Compensatory Allowance లేదా House Rent Allowance, ఇంకా other allowances వస్తాయి.",
        "tts": "దీని పైన మీకు Dearness Allowance, Special Allowance, City Compensatory Allowance లేదా House Rent Allowance, ఇంకా other allowances వస్తాయి."
      },
      {
        "cue": "gross_net",
        "pause": 1.1,
        "sub": "అన్నీ కలిపినప్పుడు, gross salary చాలా చోట్ల నెలకు ₹70,000 నుండి ₹90,000 మధ్య ఉంటుందని quote చేస్తారు.",
        "tts": "అన్నీ కలిపినప్పుడు, gross salary చాలా చోట్ల నెలకు seventy thousand నుండి ninety thousand rupees మధ్య ఉంటుందని quote చేస్తారు."
      },
      {
        "cue": "gross_net",
        "pause": 1.1,
        "sub": "Provident Fund, pension contribution ఇంకా tax లాంటి deductions పోను, చాలా sources లో take-home pay roughly ₹55,000 నుండి ₹76,000 range లో చూపిస్తారు.",
        "tts": "Provident Fund, pension contribution ఇంకా tax లాంటి deductions పోను, చాలా sources లో take home pay roughly fifty five thousand నుండి seventy six thousand rupees per month range లో చూపిస్తారు."
      },
      {
        "cue": "warning_var",
        "pause": 1.0,
        "sub": "ఇంత wide range ఎందుకు? ఎందుకంటే ఇది మీ bank, మీకు posting వచ్చిన city, ఇంకా మీకు వర్తించే deductions మీద depend అవుతుంది.",
        "tts": "ఇంత wide range ఎందుకు? ఎందుకంటే ఇది మీ bank, మీకు posting వచ్చిన city, ఇంకా మీకు వర్తించే deductions మీద depend అవుతుంది."
      },
      {
        "cue": "warning_var",
        "pause": 1.1,
        "sub": "వేర్వేరు websites లో figures మారుతుంటాయి కాబట్టి, వీటిని ఒక good estimate గా తీసుకొని, bank official notice లో ఎప్పుడూ confirm చేసుకోండి.",
        "tts": "వేర్వేరు websites లో figures మారుతుంటాయి కాబట్టి, వీటిని ఒక good estimate గా తీసుకొని, bank official notice లో ఎప్పుడూ confirm చేసుకోండి."
      },
      {
        "cue": "perks",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Salary తో పాటు మీకు medical benefits, Leave Travel Concession, staff కోసం loan facilities, ఇంకా ఒక pension scheme కూడా లభిస్తాయి.",
        "tts": "Salary తో పాటు మీకు medical benefits, Leave Travel Concession, staff కోసం loan facilities, ఇంకా ఒక pension scheme కూడా దొరుకుతాయి."
      },
      {
        "cue": "perks",
        "pause": 1.3,
        "sub": "ప్రతి ఏడాది increments తో మీ basic pay పెరుగుతుంది, promotions దానిని ఇంకా పైకి తీసుకెళ్తాయి. ఇదే bank PO ని ఒక secure, respected అండ్ growing career గా మారుస్తుంది.",
        "tts": "ప్రతి ఏడాది increments తో మీ basic pay పెరుగుతుంది, promotions దానిని ఇంకా పైకి తీసుకెళ్తాయి. ఇదే bank P O ని ఒక secure, respected అండ్ growing career గా మారుస్తుంది."
      }
    ]
  },
  {
    "id": "s06",
    "title": "The Three Selection Gates at a Glance",
    "category": "SELECTION ROADMAP",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "road_intro",
        "pause": 0.9,
        "sfx": "pop",
        "sub": "ఇప్పుడు మీ ముందున్న exam road చూద్దాం. ఇక్కడ మొత్తం 3 gates ఉంటాయి.",
        "tts": "ఇప్పుడు మీ ముందున్న exam road చూద్దాం. ఇక్కడ మొత్తం three gates ఉంటాయి."
      },
      {
        "cue": "gate1",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Gate 1: Preliminary Exam. ఇది 60 minutes లో 100 marks కి ఉంటుంది. ఇది కేవలం qualifying మాత్రమే.",
        "tts": "Gate one: Preliminary Exam. ఇది sixty minutes లో one hundred marks కి ఉంటుంది. ఇది కేవలం qualifying మాత్రమే."
      },
      {
        "cue": "gate1",
        "pause": 1.0,
        "sub": "అంటే మీరు నెక్స్ట్ స్టేజ్ కి వెళ్తారా లేదా అని decide చేయడానికి మాత్రమే Prelims — final merit లో ఈ marks count అవ్వవు.",
        "tts": "అంటే మీరు next stage కి వెళ్తారా లేదా అని decide చేయడానికి మాత్రమే Prelims, final merit లో ఈ marks count అవ్వవు."
      },
      {
        "cue": "gate2",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Gate 2: Mains Exam. ఇది 225 marks. Objective part 160 minutes లో 200 marks కి, అండ్ descriptive part 30 minutes లో 25 marks కి ఉంటుంది.",
        "tts": "Gate two: Mains Exam. ఇది two hundred and twenty five marks. Objective part one hundred and sixty minutes లో two hundred marks కి, అండ్ descriptive part thirty minutes లో twenty five marks కి ఉంటుంది."
      },
      {
        "cue": "gate2",
        "pause": 1.0,
        "sub": "Total గా 3 hours 10 minutes. ఇదే మీ final rank ని decide చేస్తుంది.",
        "tts": "Total గా three hours ten minutes. ఇదే మీ final rank ని decide చేస్తుంది."
      },
      {
        "cue": "gate3",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Gate 3: Interview — ఇది 100 marks కి ఉంటుంది.",
        "tts": "Gate three: Interview, ఇది one hundred marks కి ఉంటుంది."
      },
      {
        "cue": "merit_ratio",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "మీ final merit అనేది Mains ఇంకా Interview కలిపి 80 to 20 ratio లో తయారవుతుంది. అంటే Mains కి 80%, Interview కి 20% weightage ఉంటుంది.",
        "tts": "మీ final merit అనేది Mains ఇంకా Interview కలిపి eighty to twenty ratio లో తయారవుతుంది. అంటే Mains కి eighty percent, Interview కి twenty percent weightage ఉంటుంది."
      },
      {
        "cue": "merit_ratio",
        "pause": 1.0,
        "sub": "కాబట్టి Mains లో మీరు వేసే hard work ఏ అందరికంటే ఎక్కువ value ఇస్తుంది.",
        "tts": "కాబట్టి Mains లో మీరు వేసే hard work ఏ అందరికంటే ఎక్కువ value ఇస్తుంది."
      },
      {
        "cue": "neg_marking",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "ఇంకొక key rule: Negative Marking. Prelims ఇంకా Mains objective sections రెండింటిలోనూ ప్రతి wrong answer కి 0.25 marks cut అవుతాయి.",
        "tts": "ఇంకొక key rule: Negative Marking. Prelims ఇంకా Mains objective sections రెండింటిలోనూ ప్రతి wrong answer కి zero point two five marks cut అవుతాయి."
      },
      {
        "cue": "neg_marking",
        "pause": 1.1,
        "sub": "Question blank గా వదిలేస్తే penalty ఏమీ లేదు. ఈ rule ని గుర్తుంచుకోండి — మన strategy లో దీనిని smart గా వాడతాం.",
        "tts": "Question blank గా వదిలేస్తే penalty లేదు. ఈ rule ని గుర్తుంచుకోండి, మన strategy లో దీనిని smart గా use చేస్తాం."
      }
    ]
  },
  {
    "id": "s07",
    "title": "Prelims Deep Analysis: Time Math & Strategy",
    "category": "STAGE 1 BREAKDOWN",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "donut_init",
        "pause": 0.9,
        "sfx": "pop",
        "sub": "ఇప్పుడు Prelims ని దగ్గరగా study చేద్దాం. ఇందులో 3 sections ఉంటాయి.",
        "tts": "ఇప్పుడు Prelims ని దగ్గరగా study చేద్దాం. ఇందులో three sections ఉంటాయి."
      },
      {
        "cue": "sec_english",
        "pause": 1.0,
        "sfx": "click",
        "sub": "English Language: 30 questions కి 30 marks, time 20 minutes.",
        "tts": "English Language: thirty questions కి thirty marks, time twenty minutes."
      },
      {
        "cue": "sec_quant",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Quantitative Aptitude అంటే Maths: 35 questions కి 30 marks, time 20 minutes.",
        "tts": "Quantitative Aptitude అంటే Maths: thirty five questions కి thirty marks, time twenty minutes."
      },
      {
        "cue": "sec_reasoning",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Reasoning Ability: 35 questions కి 40 marks, time 20 minutes.",
        "tts": "Reasoning Ability: thirty five questions కి forty marks, time twenty minutes."
      },
      {
        "cue": "lock_fact",
        "pause": 1.1,
        "sub": "ఇక్కడ ఒక big exam fact: ప్రతి section కి దాని సొంత timer ఉంటుంది. 20 minutes అవ్వగానే section lock అవుతుంది — మీరు వెనక్కి వెళ్లలేరు.",
        "tts": "ఇక్కడ ఒక big exam fact: ప్రతి section కి దాని సొంత timer ఉంటుంది. Twenty minutes అవ్వగానే section lock అవుతుంది, మీరు వెనక్కి వెళ్లలేరు."
      },
      {
        "cue": "cutoff_fact",
        "pause": 1.1,
        "sub": "ఇంకొక big fact: sectional cut-off ఉంటుంది. ఒక section లో zero తెచ్చుకొని ఇంకోదానితో cover చేస్తా అంటే కుదరదు — మూడింటిలోనూ cut-off clear చేయాలి.",
        "tts": "ఇంకొక big fact: sectional cut off ఉంటుంది. ఒక section లో zero తెచ్చుకొని ఇంకోదానితో cover చేస్తా అంటే కుదరదు, అన్నిట్లోనూ cut off clear చేయాలి."
      },
      {
        "cue": "time_math",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "ఇప్పుడు time చూడండి: Maths లో 20 minutes కి 35 questions అంటే ఒక్కో question కి about 34 seconds. Reasoning లో కూడా about 34 seconds. English లో about 40 seconds.",
        "tts": "ఇప్పుడు time చూడండి: Maths లో twenty minutes కి thirty five questions అంటే ఒక్కో question కి about thirty four seconds. Reasoning లో కూడా about thirty four seconds. English లో about forty seconds."
      },
      {
        "cue": "attempts",
        "pause": 1.1,
        "sub": "మీరు అన్నీ solve చేయలేరు, exam కూడా అలా expect చేయదు. Recent exams లో students analyses ప్రకారం Maths లో 20–23, Reasoning లో 21–23, English లో 21–24 good attempts గా చూపించారు.",
        "tts": "మీరు అన్నీ solve చేయలేరు, exam కూడా అలా expect చేయదు. Recent exams లో students analyses ప్రకారం Maths లో twenty to twenty three, Reasoning లో twenty one to twenty three, English లో twenty one to twenty four good attempts గా చూపించారు."
      },
      {
        "cue": "attempts",
        "pause": 1.0,
        "sub": "ఇవి కేవలం approximate guides మాత్రమే, కానీ మీకు ఒక clear target ఇస్తాయి.",
        "tts": "ఇవి కేవలం approximate guides మాత్రమే, కానీ మీకు ఒక clear target ఇస్తాయి."
      },
      {
        "cue": "topics_reasoning",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Prelims Reasoning topics: puzzles and seating arrangement, syllogism, inequalities, coding-decoding, blood relations, direction & distance.",
        "tts": "Prelims Reasoning topics: puzzles and seating arrangement, syllogism, inequalities, coding decoding, blood relations, direction and distance."
      },
      {
        "cue": "topics_reasoning",
        "pause": 1.0,
        "sub": "ఇంకా order & ranking, alphanumeric series, data sufficiency, input-output, అండ్ statement-assumption ఉంటాయి.",
        "tts": "ఇంకా order and ranking, alphanumeric series, data sufficiency, input output, అండ్ statement and assumption ఉంటాయి."
      },
      {
        "cue": "topics_maths",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Prelims Maths topics: simplification & approximation, number series, basic DI, percentage, ratio, average, SI & CI, profit & loss.",
        "tts": "Prelims Maths topics: simplification and approximation, number series, basic D I, percentage, ratio, average, simple and compound interest, profit and loss."
      },
      {
        "cue": "topics_maths",
        "pause": 1.0,
        "sub": "ఇంకా time & distance, time & work, mensuration, permutation-combination, probability, mixtures & alligation, అండ్ number system ఉంటాయి.",
        "tts": "ఇంకా time and distance, time and work, mensuration, permutation and combination, probability, mixtures and alligation, అండ్ number system ఉంటాయి."
      },
      {
        "cue": "topics_english",
        "pause": 1.1,
        "sfx": "click",
        "sub": "English topics: reading comprehension, cloze test, para jumbles, error spotting, fill in the blanks, sentence correction, vocabulary, phrase replacement, అండ్ sentence completion.",
        "tts": "English topics: reading comprehension, cloze test, para jumbles, error spotting, fill in the blanks, sentence correction, vocabulary, phrase replacement, అండ్ sentence completion."
      },
      {
        "cue": "tips_3",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "Smart tip 1: ముందే easy question types attempt చేయండి. Maths లో simplification, approximation అండ్ number series — ఇవి త్వరగా marks ఇస్తాయి.",
        "tts": "Smart tip one: ముందే easy question types attempt చేయండి. Maths లో simplification, approximation అండ్ number series, ఇవి quick marks ఇస్తాయి."
      },
      {
        "cue": "tips_3",
        "pause": 1.0,
        "sub": "Smart tip 2: ఒక్క question తో 1 minute కంటే ఎక్కువ fight చేయకండి. ఒక tough question 3 easy questions time ని దొంగిలిస్తుంది.",
        "tts": "Smart tip two: ఒక్క question తో one minute కంటే ఎక్కువ fight చేయకండి. ఒక tough question three easy questions time ని దొంగిలిస్తుంది."
      },
      {
        "cue": "tips_3",
        "pause": 1.2,
        "sub": "Smart tip 3: కనీసం 2 options ని తీసేయగలిగితేనే guess చేయండి. Negative marking వల్ల blind guessing చాలా నష్టం చేస్తుంది.",
        "tts": "Smart tip three: కనీసం two options ని remove చేయగలిగితేనే guess చేయండి. Negative marking వల్ల blind guessing చాలా hurt చేస్తుంది."
      }
    ]
  },
  {
    "id": "s08",
    "title": "Mains Deep Analysis: 2026 Revised Pattern",
    "category": "STAGE 2 BREAKDOWN",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "mains_intro",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "ఇప్పుడు Mains చూద్దాం. ఇక్కడే final ranking తయారవుతుంది.",
        "tts": "ఇప్పుడు Mains చూద్దాం. ఇక్కడే final ranking తయారవుతుంది."
      },
      {
        "cue": "mains_intro",
        "pause": 1.1,
        "sub": "2026 లో Mains pattern revise అయింది. గత years లో English 40 marks కి, objective లో 145 questions ఉండేవి.",
        "tts": "Two thousand twenty six లో Mains pattern revise అయింది. Earlier years లో English forty marks కి, objective test లో one hundred forty five questions ఉండేవి."
      },
      {
        "cue": "mains_intro",
        "pause": 1.0,
        "sub": "ఇప్పుడు 4 objective sections ఉంటాయి, ప్రతి section కి దాని సొంత timer ఉంటుంది.",
        "tts": "ఇప్పుడు four objective sections ఉంటాయి, ప్రతి section కి దాని సొంత timer ఉంటుంది."
      },
      {
        "cue": "bar_reasoning",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Reasoning: 40 questions, 60 marks, 45 minutes.",
        "tts": "Reasoning: forty questions, sixty marks, forty five minutes."
      },
      {
        "cue": "bar_ga",
        "pause": 1.1,
        "sfx": "click",
        "sub": "General, Economy and Banking Awareness — digital & financial awareness, RBI circulars తో కలిపి — 50 questions, 60 marks, 35 minutes.",
        "tts": "General, Economy and Banking Awareness, ఇందులో digital and financial awareness అండ్ R B I circulars ఉంటాయి, fifty questions, sixty marks, thirty five minutes."
      },
      {
        "cue": "bar_eng",
        "pause": 1.0,
        "sfx": "click",
        "sub": "English Language: 40 questions, 20 marks, 35 minutes.",
        "tts": "English Language: forty questions, twenty marks, thirty five minutes."
      },
      {
        "cue": "bar_di",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Data Analysis and Interpretation అంటే DI: 40 questions, 60 marks, 45 minutes.",
        "tts": "Data Analysis and Interpretation అంటే D I: forty questions, sixty marks, forty five minutes."
      },
      {
        "cue": "bar_desc",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "అంటే 160 minutes లో 170 questions కి 200 objective marks. ఆ తర్వాత Descriptive: 1 essay & 1 letter కి 25 marks, 30 minutes.",
        "tts": "అంటే one hundred sixty minutes లో one hundred seventy questions కి two hundred objective marks. ఆ తర్వాత Descriptive paper: one essay and one letter, twenty five marks, thirty minutes."
      },
      {
        "cue": "bar_desc",
        "pause": 1.0,
        "sub": "మొత్తం కలిపి 172 questions, 225 marks, అండ్ 3 hours 10 minutes.",
        "tts": "Total గా one hundred seventy two questions, two hundred twenty five marks, అండ్ three hours ten minutes."
      },
      {
        "cue": "time_sec_mains",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "Per-question time చూడండి: Reasoning అండ్ DI లో about 67 seconds. English లో about 52 seconds.",
        "tts": "Per question time చూడండి: Reasoning అండ్ D I లో about sixty seven seconds. English లో about fifty two seconds."
      },
      {
        "cue": "time_sec_mains",
        "pause": 1.1,
        "sub": "General Awareness లో కేవలం 42 seconds మాత్రమే — ఎందుకంటే అవి fact-based questions కాబట్టి fast గా answer చేయాలి.",
        "tts": "General Awareness లో కేవలం forty two seconds మాత్రమే, ఎందుకంటే అవి fact based questions కాబట్టి fast గా answer చేయాలి."
      },
      {
        "cue": "honest_note",
        "pause": 1.1,
        "sub": "ఒక honest note: IBPS year to year section marks అండ్ timings మార్చవచ్చు, కాబట్టి official notification వచ్చాక ఎప్పుడూ చదవండి.",
        "tts": "ఒక honest note: I B P S year to year section marks అండ్ timings మార్చవచ్చు, కాబట్టి official notification వచ్చాక ఎప్పుడూ చదవండి."
      },
      {
        "cue": "honest_note",
        "pause": 1.0,
        "sub": "కానీ మీరు ఈ playlist లో నేర్చుకునే skills ఏదైనా సరే అలాగే ఉంటాయి.",
        "tts": "కానీ మీరు ఈ playlist లో నేర్చుకునే skills ఏదైనా సరే అలాగే ఉంటాయి."
      },
      {
        "cue": "zoom_reas",
        "pause": 1.0,
        "sfx": "click",
        "sub": "ఇప్పుడు ప్రతి section ని చూద్దాం. Reasoning లో complex puzzles & arrangements, double line-up, critical reasoning, statement & course of action, coded inequalities, input-output, analytical decision-making ఉంటాయి.",
        "tts": "ఇప్పుడు ప్రతి section ని చూద్దాం. Reasoning లో complex puzzles and arrangements, double line up, critical reasoning, statement and course of action, coded inequalities, input output, analytical decision making ఉంటాయి."
      },
      {
        "cue": "zoom_reas",
        "pause": 1.0,
        "sub": "చాలా syllabus guides లో computer aptitude కూడా ఇక్కడే ఇస్తారు: hardware & software, OS, MS Office, networking & internet, database, cyber security basics, memory units అండ్ shortcuts.",
        "tts": "చాలా syllabus guides లో computer aptitude కూడా ఇక్కడే ఇస్తారు: hardware and software, operating systems, M S Office, networking and internet, database basics, cyber security basics, memory and storage, అండ్ shortcuts."
      },
      {
        "cue": "zoom_di",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Data Analysis & Interpretation maths-heavy section: bar graphs, line charts, pie charts, tables, caselets, radar charts అండ్ missing-data questions ఉంటాయి.",
        "tts": "Data Analysis and Interpretation maths heavy section: bar graphs, line charts, pie charts, tables, caselets, radar charts అండ్ missing data questions ఉంటాయి."
      },
      {
        "cue": "zoom_di",
        "pause": 1.0,
        "sub": "వీటితో పాటు advanced maths: quadratic equations, quantity comparison, advanced number series, word problems, permutation & combination, ఇంకా probability ఉంటాయి.",
        "tts": "వీటితో పాటు advanced maths: quadratic equations, quantity comparison, advanced number series, word problems, permutation and combination, ఇంకా probability ఉంటాయి."
      },
      {
        "cue": "zoom_ga",
        "pause": 1.0,
        "sfx": "click",
        "sub": "General, Economy & Banking Awareness: banking history & structure, RBI functions & circulars, monetary policy, SEBI, NABARD, SIDBI.",
        "tts": "General, Economy and Banking Awareness: banking history and structure, R B I functions and circulars, monetary policy, S E B I, N A B A R D, S I D B I."
      },
      {
        "cue": "zoom_ga",
        "pause": 1.0,
        "sub": "అలాగే govt schemes & budget, Basel norms & NPA, digital & financial inclusion, అండ్ insurance basics ఉంటాయి.",
        "tts": "అలాగే government schemes and budget, Basel norms and N P A, digital and financial inclusion, అండ్ insurance basics ఉంటాయి."
      },
      {
        "cue": "zoom_ga",
        "pause": 1.0,
        "sub": "ఇంకా IMF, World Bank, ADB లాంటి international organisations, last 6 months current affairs, awards, summits, అండ్ capitals, currencies, national parks, books-authors, important days లాంటి static GK ఉంటాయి.",
        "tts": "ఇంకా I M F, World Bank, A D B లాంటి international organisations, last six months current affairs, awards, summits, అండ్ capitals, currencies, national parks, books and authors, important days లాంటి static G K ఉంటాయి."
      },
      {
        "cue": "zoom_eng_desc",
        "pause": 1.0,
        "sfx": "click",
        "sub": "English Language: long reading comprehension, cloze test, para jumbles, error detection, sentence improvement, phrase replacement, fillers, idioms, ఇంకా sentence completion.",
        "tts": "English Language: long reading comprehension, cloze test, para jumbles, error detection, sentence improvement, phrase replacement, fillers, idioms, ఇంకా sentence completion."
      },
      {
        "cue": "zoom_eng_desc",
        "pause": 1.0,
        "sub": "Descriptive English లో current issues మీద ఒక essay, ఇంకా formal లేదా informal letter రాయాలి. Objective cut-off clear అయితేనే దీనిని check చేస్తారు.",
        "tts": "Descriptive English లో current issues మీద ఒక essay, ఇంకా formal లేదా informal letter రాయాలి. Objective cut off clear అయితేనే దీనిని check చేస్తారు."
      },
      {
        "cue": "zoom_eng_desc",
        "pause": 1.0,
        "sub": "ఈ paper computer పై type చేయాలి కాబట్టి around 35–40 WPM practice target పెట్టుకోండి.",
        "tts": "ఈ paper computer పై type చేయాలి కాబట్టి around thirty five to forty words per minute practice target పెట్టుకోండి."
      },
      {
        "cue": "oct2026_attempts",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "October 2026 Mains యొక్క ఒక analysis లో approx good attempts: Reasoning లో 15–20, GA లో 16–20, English లో 22–25, Data Analysis లో 12–16 చెప్పారు. వీటిని rules లా కాకుండా rough guides లా తీసుకోండి.",
        "tts": "October twenty twenty six Mains యొక్క ఒక analysis లో approximate good attempts: Reasoning లో fifteen to twenty, General Awareness లో sixteen to twenty, English లో twenty two to twenty five, Data Analysis లో twelve to sixteen చెప్పారు. వీటిని rules లా కాకుండా rough guides లా తీసుకోండి."
      },
      {
        "cue": "mains_60pct",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "Mains నుండి పెద్ద lesson: Reasoning, DI అండ్ Banking Awareness — ఈ 3 sections ఒక్కొక్కటి 60 marks కలిగి ఉన్నాయి.",
        "tts": "Mains నుండి big lesson: Reasoning, D I అండ్ Banking Awareness, ఈ three sections ఒక్కొక్కటి sixty marks కలిగి ఉన్నాయి."
      },
      {
        "cue": "mains_60pct",
        "pause": 1.2,
        "sub": "Objective లో English 20 marks ఉన్నా Prelims & Descriptive కి అవసరం. కాబట్టి Reasoning + DI కలిసి 200 లో 120 marks, Banking Awareness మరో 60 marks ఇస్తాయి.",
        "tts": "Objective లో English twenty marks ఉన్నా Prelims ఇంకా Descriptive కి అవసరం. కాబట్టి Reasoning plus D I కలిసి two hundred లో one hundred and twenty marks, Banking Awareness మరో sixty marks ఇస్తాయి."
      }
    ]
  },
  {
    "id": "s09",
    "title": "The Interview & Final Merit Gate",
    "category": "STAGE 3 BREAKDOWN",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "panel_init",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "చివరి gate అంటే Interview! ఇది 100 marks కి ఉంటుంది.",
        "tts": "చివరి gate అంటే Interview! ఇది one hundred marks కి ఉంటుంది."
      },
      {
        "cue": "panel_skills",
        "pause": 1.1,
        "sub": "Panel మీ communication, banking knowledge, confidence, decision-making, current affairs, leadership, ఇంకా మీ honesty అండ్ ethics ని check చేస్తారు.",
        "tts": "Panel మీ communication, banking knowledge, confidence, decision making, current affairs, leadership, ఇంకా మీ honesty and ethics ని check చేస్తారు."
      },
      {
        "cue": "panel_skills",
        "pause": 1.0,
        "sub": "వీటితో పాటు మీ education ఇంకా background గురించి కూడా అడుగుతారు.",
        "tts": "వీటితో పాటు మీ education ఇంకా background గురించి కూడా అడుగుతారు."
      },
      {
        "cue": "qualifying_table",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Minimum qualifying marks General category కి 40% అండ్ reserved categories కి 35% ఉంటాయి.",
        "tts": "Minimum qualifying marks General category కి forty percent అండ్ reserved categories కి thirty five percent ఉంటాయి."
      },
      {
        "cue": "merit_eq",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "Final merit అనేది Mains ఇంకా Interview కలిపి 80:20 ratio లో తయారవుతుంది. Prelims marks count అవ్వవు.",
        "tts": "Final merit అనేది Mains ఇంకా Interview కలిపి eighty to twenty ratio లో తయారవుతుంది. Prelims marks count అవ్వవు."
      },
      {
        "cue": "merit_eq",
        "pause": 1.1,
        "sub": "మీరు interview cut-off ని సొంతంగా clear చేయాల్సిందే — strong Mains marks కూడా interview fail ని cover చేయలేవు.",
        "tts": "మీరు interview cut off ని సొంతంగా clear చేయాల్సిందే, strong Mains marks కూడా interview fail ని cover చేయలేవు."
      },
      {
        "cue": "merit_eq",
        "pause": 1.1,
        "sub": "Good news ఏంటంటే ఈ interview skills అన్నీ నేర్చుకోవచ్చు. Playlist చివర్లో దీనిపై ఒక full video మనం చేస్తాం.",
        "tts": "Good news ఏంటంటే ఈ interview skills అన్నీ నేర్చుకోవచ్చు. Playlist చివర్లో దీనిపై ఒక full video మనం చేస్తాం."
      }
    ]
  },
  {
    "id": "s10",
    "title": "Syllabus Heatmap: Where the Marks Really Are",
    "category": "STRATEGIC WEIGHTAGE",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "heatmap",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "ఇప్పుడు చాలా important part. Syllabus ని analyse చేసి అసలు marks ఎక్కడ ఉన్నాయో చూద్దాం.",
        "tts": "ఇప్పుడు చాలా important part. Syllabus ని analyse చేసి అసలు marks ఎక్కడ ఉన్నాయో చూద్దాం."
      },
      {
        "cue": "heatmap",
        "pause": 1.0,
        "sub": "Prelims లో Reasoning 40 marks, Maths 30, అండ్ English 30. అంటే Reasoning largest, అండ్ Maths plus English కలిపి 60.",
        "tts": "Prelims లో Reasoning forty marks, Maths thirty, అండ్ English thirty. అంటే Reasoning biggest, అండ్ Maths plus English కలిపి sixty."
      },
      {
        "cue": "heatmap",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Mains objective లో Reasoning 60, Data Analysis 60, Banking & General Awareness 60, అండ్ English 20.",
        "tts": "Mains objective లో Reasoning sixty, Data Analysis sixty, Banking and General Awareness sixty, అండ్ English twenty."
      },
      {
        "cue": "heatmap",
        "pause": 1.0,
        "sub": "అంటే ఈ 3 big sections ఒక్కొక్కటి 30%, English 10% — plus 25 marks Descriptive English writing ఉంటుంది.",
        "tts": "అంటే ఈ three big sections ఒక్కొక్కటి thirty percent, English ten percent, plus twenty five marks Descriptive English writing ఉంటుంది."
      },
      {
        "cue": "maths_30pct",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "ఒక interesting point చూడండి: Maths-based marks Prelims లో about 30%, ఇంకా Mains objective లో DI ద్వారా about 30% ఉన్నాయి. చాలా reasoning puzzles కి కూడా fast correct calculation కావాలి.",
        "tts": "ఒక interesting point చూడండి: Maths based marks Prelims లో about thirty percent, ఇంకా Mains objective లో D I ద్వారా about thirty percent ఉన్నాయి. చాలా reasoning puzzles కి కూడా fast correct calculation కావాలి."
      },
      {
        "cue": "weeks_learn",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Next, ఒక్కొక్క area నేర్చుకోవడానికి ఎంత time పడుతుందో చూడండి. Weeks లో quick గా నేర్చుకునేవి: computer aptitude, static GK, ఇంకా blood relations, direction, syllogism లాంటి reasoning types.",
        "tts": "Next, ఒక్కొక్క area నేర్చుకోవడానికి ఎంత time పడుతుందో చూడండి. Weeks లో quick గా నేర్చుకునేవి: computer aptitude, static G K, ఇంకా blood relations, direction, syllogism లాంటి reasoning types."
      },
      {
        "cue": "months_learn",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Months పట్టేవి: English, ఎందుకంటే language నెమ్మదిగా grow అవుతుంది; ఇంకా Maths calculation speed, ఎందుకంటే speed రోజూ practice చేస్తేనే వస్తుంది.",
        "tts": "Months పట్టేవి: English, ఎందుకంటే language నెమ్మదిగా grow అవుతుంది; ఇంకా Maths calculation speed, ఎందుకంటే speed రోజూ practice చేస్తేనే వస్తుంది."
      },
      {
        "cue": "daily_learn",
        "pause": 1.1,
        "sfx": "click",
        "sub": "ఎప్పుడూ ఆగని daily పని: current affairs అండ్ banking awareness — రోజూ update చేయాలి. ఇది ఇప్పుడు Mains లో 60 marks కాబట్టి daily habit చాలా pay off ఇస్తుంది.",
        "tts": "ఎప్పుడూ ఆగని daily పని: current affairs అండ్ banking awareness, రోజూ update చేయాలి. ఇది ఇప్పుడు Mains లో sixty marks కాబట్టి daily habit చాలా pay off ఇస్తుంది."
      },
      {
        "cue": "daily_learn",
        "pause": 1.1,
        "sub": "దీని నుండి ఒక clear rule వచ్చింది: slow గా grow అయ్యే skills ని early గా start చేయండి, quick వాటిని తర్వాత పెట్టుకోండి. అందుకే study order చాలా matter అవుతుంది.",
        "tts": "దీని నుండి ఒక clear rule వచ్చింది: slow గా grow అయ్యే skills ని early గా start చేయండి, quick వాటిని తర్వాత పెట్టుకోండి. అందుకే study order చాలా matter అవుతుంది."
      }
    ]
  },
  {
    "id": "s11",
    "title": "Is Maths the Best First Subject?",
    "category": "STUDY PRIORITY",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "scale_init",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "సో, Maths ని first subject గా తీసుకోవడం best ఏనా? చాలా మంది beginners కి నా honest answer: YES. ఎందుకో చూద్దాం.",
        "tts": "సో, Maths ని first subject గా తీసుకోవడం best ఏనా? చాలా మంది beginners కి నా honest answer: YES. ఎందుకో చూద్దాం."
      },
      {
        "cue": "reason12",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Reason 1: Calculation speed మొత్తం exam కి base. Tables, squares, fractions, percentages నేర్చుకుంటే Maths, DI, simplification అండ్ puzzles అన్నీ fast అవుతాయి.",
        "tts": "Reason one: Calculation speed మొత్తం exam కి base. Tables, squares, fractions, percentages నేర్చుకుంటే Maths, D I, simplification అండ్ puzzles అన్నీ fast అవుతాయి."
      },
      {
        "cue": "reason12",
        "pause": 1.0,
        "sub": "Reason 2: మీరు Maths ని cram చేయలేరు. Banking fact ని exam ముందు రాత్రి చదవొచ్చు కానీ speed ఒక్క రాత్రిలో build చేయలేరు.",
        "tts": "Reason two: మీరు Maths ని cram చేయలేరు. Banking fact ని exam ముందు రాత్రి చదవొచ్చు కానీ speed ఒక్క రాత్రిలో build చేయలేరు."
      },
      {
        "cue": "reason34",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Reason 3: Maths లో clear right and wrong answers ఉంటాయి. ప్రతి correct answer confidence ఇస్తుంది, అది next topic ని easy చేస్తుంది.",
        "tts": "Reason three: Maths లో clear right and wrong answers ఉంటాయి. ప్రతి correct answer confidence ఇస్తుంది, అది next topic ని easy చేస్తుంది."
      },
      {
        "cue": "reason34",
        "pause": 1.1,
        "sub": "Reason 4: Maths path ఒక natural ladder — calculation, arithmetic, DI, advanced topics. ప్రతి step తర్వాతి దానికి support ఇస్తుంది. పైగా DI ఒక్కటే Mains లో 60 marks.",
        "tts": "Reason four: Maths path ఒక natural ladder, calculation, arithmetic, D I, advanced topics. ప్రతి step తర్వాతి దానికి support ఇస్తుంది. పైగా D I ఒక్కటే Mains లో sixty marks."
      },
      {
        "cue": "warnings",
        "pause": 1.1,
        "sfx": "pop",
        "sub": "ఇప్పుడు 2 honest warnings. Warning 1: Prelims లో Reasoning 40 marks, Mains లో 60 marks. కాబట్టి Maths first 3–4 weeks తర్వాత Reasoning కూడా start చేయండి.",
        "tts": "ఇప్పుడు two honest warnings. Warning one: Prelims లో Reasoning forty marks, Mains లో sixty marks. కాబట్టి Maths first three to four weeks తర్వాత Reasoning కూడా start చేయండి."
      },
      {
        "cue": "timetable",
        "pause": 1.1,
        "sfx": "click",
        "sub": "Warning 2: English కి daily habit కావాలి — Prelims cut-off & descriptive కి ఇది అవసరం. Maths అయ్యాక English అంటే late అవుతుంది.",
        "tts": "Warning two: English కి daily habit కావాలి, Prelims cut off అండ్ descriptive కి ఇది అవసరం. Maths అయ్యాక English అంటే late అవుతుంది."
      },
      {
        "cue": "timetable",
        "pause": 1.0,
        "sub": "సో day 1 నుండే daily 20–30 minutes ఒక editorial లేదా article చదివి, 5 new words నోట్ చేసుకోండి.",
        "tts": "సో day one నుండే daily twenty to thirty minutes ఒక editorial లేదా article చదివి, five new words note చేసుకోండి."
      },
      {
        "cue": "strong_note",
        "pause": 1.0,
        "sub": "ఒకవేళ మీరు already Maths లో strong అయితే, Reasoning puzzles తో start చేయండి లేదా English కి ఎక్కువ time ఇవ్వండి — మీకు ఏది weak అండ్ slow ఉందో దాంతో start చేయండి.",
        "tts": "ఒకవేళ మీరు already Maths లో strong అయితే, Reasoning puzzles తో start చేయండి లేదా English కి ఎక్కువ time ఇవ్వండి, మీకు ఏది weak అండ్ slow ఉందో దాంతో start చేయండి."
      },
      {
        "cue": "ladder_10",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "ఈ playlist లో మనం follow అయ్యే Maths order: 1. Calculation Speed — tables, squares, cubes, fractions & percentage values. 2. Simplification & Approximation. 3. Number Series.",
        "tts": "ఈ playlist లో మనం follow అయ్యే Maths order: One, Calculation Speed, tables, squares, cubes, fractions and percentage values. Two, Simplification and Approximation. Three, Number Series."
      },
      {
        "cue": "ladder_10",
        "pause": 1.0,
        "sub": "4. Percentage, Ratio & Average. 5. Profit & Loss, SI & CI. 6. Time & Distance, Time & Work. 7. Mixtures, Mensuration & Number System.",
        "tts": "Four, Percentage, Ratio and Average. Five, Profit and Loss, Simple and Compound Interest. Six, Time and Distance, Time and Work. Seven, Mixtures, Mensuration and Number System."
      },
      {
        "cue": "ladder_10",
        "pause": 1.0,
        "sub": "8. Permutation, Combination & Probability. 9. Data Interpretation in all its forms. 10. Mains కోసం Quadratic Equations & Quantity Comparison.",
        "tts": "Eight, Permutation, Combination and Probability. Nine, Data Interpretation in all its forms. Ten, Mains కోసం Quadratic Equations and Quantity Comparison."
      },
      {
        "cue": "ladder_10",
        "pause": 1.2,
        "sfx": "chime",
        "sub": "Simple rule: current topic లో target time లో 10 questions లో కనీసం 8 correct గా solve చేసే వరకు next topic కి వెళ్లకండి.",
        "tts": "Simple rule: current topic లో target time లో ten questions లో కనీసం eight correct గా solve చేసే వరకు next topic కి వెళ్లకండి."
      }
    ]
  },
  {
    "id": "s12",
    "title": "Your 6-Month Roadmap & Next Video",
    "category": "ACTION PLAN",
    "accent": "#0D9488",
    "lead": 0.6,
    "tail": 1.6,
    "lines": [
      {
        "cue": "m123",
        "pause": 1.0,
        "sfx": "pop",
        "sub": "మీ కోసం ఒక simple roadmap ఇస్తాను. Month 1: Maths base అండ్ daily English habit.",
        "tts": "మీ కోసం ఒక simple roadmap ఇస్తాను. Month one: Maths base అండ్ daily English habit."
      },
      {
        "cue": "m123",
        "pause": 1.0,
        "sub": "Month 2: Reasoning begin చేయండి — main గా puzzles & syllogism. Month 3: Prelims mock tests రాసి మీ mistakes ని study చేయండి.",
        "tts": "Month two: Reasoning begin చేయండి, main గా puzzles and syllogism. Month three: Prelims mock tests రాసి మీ mistakes ని study చేయండి."
      },
      {
        "cue": "m456",
        "pause": 1.0,
        "sfx": "click",
        "sub": "Month 4: Mains level కి వెళ్ళండి — DI, advanced reasoning, banking awareness. Month 5: Mains mock tests అండ్ descriptive writing practice.",
        "tts": "Month four: Mains level కి వెళ్ళండి, D I, advanced reasoning అండ్ banking awareness. Month five: Mains mock tests అండ్ descriptive writing practice."
      },
      {
        "cue": "m456",
        "pause": 1.0,
        "sub": "Month 6: revision, current affairs, ఇంకా interview preparation.",
        "tts": "Month six: revision, current affairs, ఇంకా interview preparation."
      },
      {
        "cue": "m456",
        "pause": 1.1,
        "sub": "ఇది ఒక guide మాత్రమే — notification రాగానే actual dates ప్రకారం plan adjust చేయండి.",
        "tts": "ఇది ఒక guide మాత్రమే, notification రాగానే actual dates ప్రకారం plan adjust చేయండి."
      },
      {
        "cue": "m456",
        "pause": 1.1,
        "sub": "Past cycles లో notification సాధారణంగా middle of the year లో వచ్చింది, కానీ confirmed dates కోసం official website ibps.in check చేయండి.",
        "tts": "Past cycles లో notification సాధారణంగా middle of the year లో వచ్చింది, కానీ confirmed dates కోసం official website I B P S dot in check చేయండి."
      },
      {
        "cue": "habits_3",
        "pause": 1.1,
        "sfx": "click",
        "sub": "3 habits మీ result ని decide చేస్తాయి: First, రోజూ కనీసం 1 hour practice చేయండి. Second, ఒక mistake notebook లో ఎందుకు తప్పు జరిగిందో రాయండి.",
        "tts": "Three habits మీ result ని decide చేస్తాయి: First, రోజూ కనీసం one hour practice చేయండి. Second, ఒక mistake notebook లో ప్రతి question ఎందుకు wrong అయిందో రాయండి."
      },
      {
        "cue": "habits_3",
        "pause": 1.0,
        "sub": "Third, మీ basics ready అయ్యాక ప్రతి week ఒక mock test రాయండి.",
        "tts": "Third, మీ basics ready అయ్యాక ప్రతి week ఒక mock test రాయండి."
      },
      {
        "cue": "v2_preview",
        "pause": 1.1,
        "sfx": "chime",
        "sub": "Next video లో మనం Maths start చేస్తాం! Video 2: 'Calculation Speed — The Secret Foundation of Every Bank Exam'.",
        "tts": "Next video లో మనం Maths start చేస్తాం! Video two: Calculation Speed, The Secret Foundation of Every Bank Exam."
      },
      {
        "cue": "v2_preview",
        "pause": 1.1,
        "sub": "అందులో tables, squares, cubes, fractions అండ్ percentage shortcuts నేర్చుకుంటాం — మీ speed పెరగడం మీరే చూస్తారు.",
        "tts": "అందులో tables, squares, cubes, fractions అండ్ percentage shortcuts నేర్చుకుంటాం, మీ speed grow అవ్వడం మీరే చూస్తారు."
      },
      {
        "cue": "v2_preview",
        "pause": 1.2,
        "sub": "వెళ్లే ముందు ఒక చిన్న task: Prelims లో మీ target score ఇంకా start చేయాలనుకునే date మీ notebook లో రాసుకోండి.",
        "tts": "వెళ్లే ముందు ఒక చిన్న task: Prelims లో మీ target score ఇంకా start చేయాలనుకునే date మీ notebook లో రాసుకోండి."
      }
    ]
  },
  {
    "id": "s13",
    "title": "Outro & Consistency Promise",
    "category": "NEXT STEP",
    "accent": "#D97706",
    "lead": 0.6,
    "tail": 10.0,
    "lines": [
      {
        "cue": "stars",
        "pause": 1.3,
        "sfx": "piano_note",
        "sub": "మీరు perfect గా ఉండాల్సిన అవసరం లేదు. మీరు చేయాల్సిందల్లా regular గా ఉండటమే.",
        "tts": "మీరు perfect గా ఉండాల్సిన అవసరం లేదు. మీరు చేయాల్సిందల్లా regular గా ఉండటమే."
      },
      {
        "cue": "quote",
        "pause": 1.4,
        "sub": "One step a day. That is how officers are made.",
        "tts": "One step a day. That is how officers are made."
      },
      {
        "cue": "end_card",
        "pause": 1.2,
        "sfx": "chime",
        "sub": "ఈ రోజు ఒక్క అడుగు వేయండి. నేను మిమ్మల్ని next video లో కలుస్తాను. Take care, and thank you for learning with me.",
        "tts": "ఈ రోజు ఒక్క అడుగు వేయండి. నేను మిమ్మల్ని next video లో కలుస్తాను. Take care, and thank you for learning with me."
      }
    ]
  }
]

TELUGU_NUM_WORDS = [
  "ఒకటి", "రెండు", "మూడు", "నాలుగు", "ఐదు", "ఆరు", "ఏడు", "ఎనిమిది", "తొమ్మిది", "పది",
  "వంద", "వేయి", "లక్ష", "కోటి", "మొదటి", "రెండవ", "మూడవ", "మూడోది", "నాల్గవ", "ఐదవ"
]

errors = []
total_tokens = 0
total_pauses = 0
for s in SCENES:
    s_tokens = 0
    s_pauses = s["lead"] + s["tail"]
    for idx, ln in enumerate(s["lines"]):
        t = ln["tts"]
        bad = re.findall(r"[0-9%₹$×÷²³√∛°+−=<>]", t)
        if bad:
            errors.append(f"{s['id']} line {idx}: forbidden TTS chars {bad} in: {t}")
        for tw in TELUGU_NUM_WORDS:
            if tw in t:
                errors.append(f"{s['id']} line {idx}: Telugu number word '{tw}' in: {t}")
        # Ensure unhurried peaceful breathing room after every line (+0.2s calm pause)
        if s["id"] != "s01":
            ln["pause"] = round(ln.get("pause", 0.9) + 0.25, 2)
        s_tokens += len(t.split())
        s_pauses += ln.get("pause", 0.6)
    total_tokens += s_tokens
    total_pauses += s_pauses
    est = s_tokens * 0.54 + s_pauses
    print(f"{s['id']}: {len(s['lines']):2d} lines, {s_tokens:3d} tokens, pauses={s_pauses:4.1f}s -> est={est:5.1f}s ({est/60:.2f}m)")

if errors:
    raise SystemExit("TTS VALIDATION FAILED:\n" + "\n".join(errors))

est_total = total_tokens * 0.54 + total_pauses
print(f"\nTOTAL: {total_tokens} tokens, pauses={total_pauses:.1f}s -> EST TOTAL = {est_total:.1f}s = {est_total/60:.2f} mins")

out_path = os.path.join("src", "IBPSVideo1", "script.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(SCENES, f, indent=2, ensure_ascii=False)
print("Saved", out_path)
