// A1-A2 Support Classes Data
// 13 Topics: Colours/Favourites, Numbers, Days/Months, Classroom Objects/Actions,
// Classroom Language, Personal Info, Emotions, To Be, Have/Has,
// Articles, Present Simple, Present Continuous, Past Simple

const DIAGNOSTIC_TEST = {
  title:"Diagnostic Test — All Topics",
  desc:"This test covers all 13 topics of the course. Select the best answer for each question.",
  questions:[
    {q:"'My favourite colour ___ blue.'",opts:["am","are","is","be"],ans:2,explain:"My favourite colour = it → is."},
    {q:"Choose the correct sentence:",opts:["I have a pencil red.","I have red a pencil.","I have a red pencil.","Red pencil I have."],ans:2,explain:"Colour goes BEFORE the noun: a red pencil."},
    {q:"How do you write 25 in English?",opts:["Twentyfive","Twenty-five","Twenti five","Twenty five"],ans:1,explain:"25 = Twenty-five (with a hyphen)."},
    {q:"'There are ___ days in a week.'",opts:["five","six","seven","eight"],ans:2,explain:"There are 7 (seven) days in a week."},
    {q:"Which month comes after March?",opts:["February","May","April","June"],ans:2,explain:"January, February, March, April, May..."},
    {q:"Which day comes after Tuesday?",opts:["Monday","Wednesday","Thursday","Friday"],ans:1,explain:"Mon, Tue, Wed, Thu, Fri, Sat, Sun."},
    {q:"Choose the classroom object:",opts:["Kitchen","Backpack","Bedroom","Garden"],ans:1,explain:"A backpack is a classroom object."},
    {q:"'___ me the book, please.'",opts:["Go","Listen","Pass","Write"],ans:2,explain:"'Pass me' = give me. Pass me the book, please."},
    {q:"'___ your book to page 5.'",opts:["Listen","Open","Write","Go"],ans:1,explain:"Open your book = open it to a page."},
    {q:"Choose the correct classroom instruction:",opts:["Not talk!","No talk!","Don't talk!","Doesn't talk!"],ans:2,explain:"Negative imperative: Don't + verb."},
    {q:"'What ___ your name?'",opts:["am","are","is","be"],ans:2,explain:"With 'your name' (= it) we use 'is'."},
    {q:"'How old ___ you?'",opts:["am","are","is","be"],ans:1,explain:"With 'you' we use 'are': How old are you?"},
    {q:"'___ are you?' 'I'm happy.'",opts:["What","Who","How","When"],ans:2,explain:"'How are you?' asks about feelings."},
    {q:"Choose the emotion:",opts:["Happy","Book","Run","Table"],ans:0,explain:"Happy is an emotion/feeling."},
    {q:"'She looks ___.' (she is smiling)",opts:["sad","angry","happy","tired"],ans:2,explain:"Smiling = happy."},
    {q:"'I ___ a student.'",opts:["am","are","is","be"],ans:0,explain:"I + am: I am a student."},
    {q:"'They ___ from London.'",opts:["is","am","are","be"],ans:2,explain:"They + are: They are from London."},
    {q:"'___ you have a pen?'",opts:["Are","Is","Do","Have"],ans:2,explain:"Do + you + have: Do you have a pen?"},
    {q:"'She ___ a blue backpack.'",opts:["have","has","is have","are have"],ans:1,explain:"She/He/It + has: She has a blue backpack."},
    {q:"'I need ___ umbrella.'",opts:["a","an","the","—"],ans:1,explain:"Vowel sound → 'an': an umbrella."},
    {q:"'Look at ___ birds over there!'",opts:["this","that","these","those"],ans:3,explain:"Far + plural → 'those'."},
    {q:"'She ___ to school by bus every day.'",opts:["go","goes","going","gos"],ans:1,explain:"She + goes (add -es)."},
    {q:"'Look! They ___ football right now.'",opts:["play","plays","are playing","played"],ans:2,explain:"Right now → Present Continuous: are playing."},
    {q:"'We ___ a great time at the party last night.'",opts:["have","has","had","having"],ans:2,explain:"Past of 'have' = 'had'. We had a great time."},
    {q:"'She ___ to Paris last summer.'",opts:["go","goes","went","going"],ans:2,explain:"Past of 'go' = 'went'. She went to Paris."},
    {q:"'___ you at the concert yesterday?'",opts:["Are","Were","Do","Did"],ans:1,explain:"Past of 'are' = 'were': Were you at the concert?"},
  ]
};

const LESSONS = [
  // ===== LESSON 1: COLOURS & FAVOURITE THINGS =====
  {
    id:"c1", tab:"Lesson 1", badge:"A1", title:"Colours & Favourite Things",
    subtitle:"Describing what you have and what you like",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="2">🎨 Colours</th><th colspan="2">🎨 Colours</th></tr>'+
      '<tr><td>🔴 Red</td><td>red</td><td>🟠 Orange</td><td>orange</td></tr>'+
      '<tr><td>🟡 Yellow</td><td>yellow</td><td>🟢 Green</td><td>green</td></tr>'+
      '<tr><td>🔵 Blue</td><td>blue</td><td>🟣 Purple</td><td>purple</td></tr>'+
      '<tr><td>🩷 Pink</td><td>pink</td><td>⚫ Black</td><td>black</td></tr>'+
      '<tr><td>⚪ White</td><td>white</td><td>🟤 Brown</td><td>brown</td></tr>'+
      '<tr><td>🩶 Grey</td><td>grey</td><td>🩵 Light blue</td><td>light blue</td></tr>'+
      '<tr><th colspan="4">❤️ Favourite Things — Structure</th></tr>'+
      '<tr><td colspan="2"><b>Question</b></td><td colspan="2"><b>Answer</b></td></tr>'+
      '<tr><td colspan="2">What is your favourite colour?</td><td colspan="2">My favourite colour is pink.</td></tr>'+
      '<tr><td colspan="2">What is your favourite animal?</td><td colspan="2">My favourite animal is a dog.</td></tr>'+
      '<tr><td colspan="2">What is your favourite food?</td><td colspan="2">My favourite food is pizza.</td></tr>'+
      '<tr><th colspan="4">📌 Rule: Colour goes BEFORE the noun</th></tr>'+
      '<tr><td colspan="2">✅ a <b>pink</b> pencil case</td><td colspan="2">❌ a pencil case pink</td></tr>'+
      '<tr><td colspan="2">✅ a <b>green</b> book</td><td colspan="2">❌ I have <b>an</b> orange notebook (vowel!)</td></tr>'+
      '</table>',
    theory:'Colours are <b>adjectives</b> — they describe nouns. In English, adjectives go <b>before</b> the noun: a <b>red</b> pencil, a <b>blue</b> backpack. Use <b>"a"</b> before consonant sounds and <b>"an"</b> before vowel sounds (orange, indigo). To talk about favourites: <b>My favourite ___ is ___.</b>',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Colours & Favourites", questions:[
      {q:"Complete: 'I have ___ orange notebook.'",opts:["a","an","the","some"],ans:1,explain:"Orange starts with a vowel sound → 'an orange notebook'."},
      {q:"Which sentence is correct?",opts:["I have a pencil case pink.","I have pink pencil case.","I have a pink pencil case.","Pink I have pencil case."],ans:2,explain:"Colour BEFORE noun: a pink pencil case."},
      {q:"'My favourite colour ___ blue.'",opts:["am","are","is","be"],ans:2,explain:"My favourite colour = it → is."},
      {q:"Choose the correct question about favourites:",opts:["What is your colour favourite?","What your favourite colour is?","What is your favourite colour?","What colour your favourite is?"],ans:2,explain:"Correct word order: What is your favourite colour?"},
      {q:"'I have a ___ dog.' (the colour of coal)",opts:["white","red","green","black"],ans:3,explain:"Coal is black → I have a black dog."},
    ]}]
  },

  // ===== LESSON 2: NUMBERS 1–150 =====
  {
    id:"c2", tab:"Lesson 2", badge:"A1", title:"Numbers 1 to 150",
    subtitle:"Cardinal numbers: counting and using numbers",
    chart:'<table class="grammar-chart">'+
      '<tr><th>1–10</th><th>11–20</th><th>Tens</th><th>Compounds</th></tr>'+
      '<tr><td>1 one</td><td>11 eleven</td><td>20 twenty</td><td>21 twenty-one</td></tr>'+
      '<tr><td>2 two</td><td>12 twelve</td><td>30 thirty</td><td>25 twenty-five</td></tr>'+
      '<tr><td>3 three</td><td>13 thirteen</td><td>40 forty</td><td>32 thirty-two</td></tr>'+
      '<tr><td>4 four</td><td>14 fourteen</td><td>50 fifty</td><td>44 forty-four</td></tr>'+
      '<tr><td>5 five</td><td>15 fifteen</td><td>60 sixty</td><td>56 fifty-six</td></tr>'+
      '<tr><td>6 six</td><td>16 sixteen</td><td>70 seventy</td><td>67 sixty-seven</td></tr>'+
      '<tr><td>7 seven</td><td>17 seventeen</td><td>80 eighty</td><td>78 seventy-eight</td></tr>'+
      '<tr><td>8 eight</td><td>18 eighteen</td><td>90 ninety</td><td>89 eighty-nine</td></tr>'+
      '<tr><td>9 nine</td><td>19 nineteen</td><td>100 one hundred</td><td>99 ninety-nine</td></tr>'+
      '<tr><td>10 ten</td><td>20 twenty</td><td>150 one hundred and fifty</td><td>115 one hundred and fifteen</td></tr>'+
      '<tr><th colspan="4">⚠️ Watch out! Irregular forms</th></tr>'+
      '<tr><td colspan="2">12 = twelve (not "twoteen")</td><td colspan="2">40 = forty (NOT "fourty")</td></tr>'+
      '<tr><td colspan="2">15 = fifteen (NOT "fiveteen")</td><td colspan="2">50 = fifty (NOT "fivety")</td></tr>'+
      '</table>',
    theory:'Cardinal numbers tell us <b>how many</b>. Numbers <b>21–99</b> use a hyphen: twenty-<b>one</b>, thirty-<b>two</b>. After 100: one hundred <b>and</b> fifteen. Common mistakes: <b>forty</b> (not "fourty"), <b>twelve</b> (not "twoteen"), <b>fifteen</b> (not "fiveteen").',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Numbers", questions:[
      {q:"How do you write 15?",opts:["Fiveteen","Fiften","Fifteen","Fiftteen"],ans:2,explain:"15 = Fifteen. Not 'fiveteen'."},
      {q:"How do you write 40?",opts:["Fourty","Forty","Fourtie","Fortie"],ans:1,explain:"40 = Forty. No 'u' after the 'fo'."},
      {q:"'There are ___ months in a year.'",opts:["ten","eleven","twelve","thirteen"],ans:2,explain:"There are 12 (twelve) months in a year."},
      {q:"How do you write 25?",opts:["Twentyfive","Twenty five","Twenty-five","Twently-five"],ans:2,explain:"21-99: use a hyphen: twenty-five."},
      {q:"How do you write 100?",opts:["One hundred","A hundred and","One-hundred","Hundred one"],ans:0,explain:"100 = one hundred (or a hundred)."},
    ]}]
  },

  // ===== LESSON 3: DAYS & MONTHS =====
  {
    id:"c3", tab:"Lesson 3", badge:"A1", title:"Days & Months",
    subtitle:"Days of the week and months of the year",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Days of the Week</th><th>Abbreviation</th><th>Months</th><th>Season</th></tr>'+
      '<tr><td>Monday</td><td>Mon</td><td>January</td><td rowspan="3">❄️ Winter</td></tr>'+
      '<tr><td>Tuesday</td><td>Tue</td><td>February</td></tr>'+
      '<tr><td>Wednesday</td><td>Wed</td><td>March</td></tr>'+
      '<tr><td>Thursday</td><td>Thu</td><td>April</td><td rowspan="3">🌸 Spring</td></tr>'+
      '<tr><td>Friday</td><td>Fri</td><td>May</td></tr>'+
      '<tr><td>Saturday</td><td>Sat</td><td>June</td></tr>'+
      '<tr><td>Sunday</td><td>Sun</td><td>July</td><td rowspan="3">☀️ Summer</td></tr>'+
      '<tr><td></td><td></td><td>August</td></tr>'+
      '<tr><td></td><td></td><td>September</td></tr>'+
      '<tr><th colspan="2">📌 Key Rules</th><td>October</td><td rowspan="3">🍂 Autumn</td></tr>'+
      '<tr><td colspan="2">Always capitalise: Monday, January</td><td>November</td></tr>'+
      '<tr><td colspan="2">Weekend: Saturday + Sunday</td><td>December</td></tr>'+
      '</table>',
    theory:'Days and months are always written with a <b>capital letter</b>: Monday, January. The week starts on <b>Monday</b> in most of Europe. <b>Weekdays</b>: Mon–Fri. <b>Weekend</b>: Sat–Sun. Use <b>"on"</b> with days: <i>on Monday</i>. Use <b>"in"</b> with months: <i>in January</i>.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Days & Months", questions:[
      {q:"Which day comes after Wednesday?",opts:["Monday","Tuesday","Thursday","Friday"],ans:2,explain:"Mon, Tue, Wed, Thu, Fri, Sat, Sun → Thursday comes after Wednesday."},
      {q:"Which month comes after July?",opts:["June","September","August","October"],ans:2,explain:"...June, July, August, September... → August comes after July."},
      {q:"'My birthday is ___ March.'",opts:["on","in","at","to"],ans:1,explain:"Use 'in' with months: in March, in January."},
      {q:"'We have English class ___ Monday.'",opts:["in","at","on","to"],ans:2,explain:"Use 'on' with days: on Monday, on Friday."},
      {q:"Which months are in summer? (Northern hemisphere)",opts:["Dec, Jan, Feb","Mar, Apr, May","Jun, Jul, Aug","Sep, Oct, Nov"],ans:2,explain:"Summer in the northern hemisphere: June, July, August."},
    ]}]
  },

  // ===== LESSON 4: CLASSROOM OBJECTS & ACTIONS =====
  {
    id:"c4", tab:"Lesson 4", badge:"A1", title:"Classroom Objects & Actions",
    subtitle:"Things in the classroom and what you can do with them",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="2">📚 Classroom Objects (Nouns)</th><th colspan="2">⚡ Actions (Verbs)</th></tr>'+
      '<tr><td>📖 a book</td><td>books</td><td>read</td><td>read a book</td></tr>'+
      '<tr><td>✏️ a pencil</td><td>pencils</td><td>write</td><td>write with a pencil</td></tr>'+
      '<tr><td>🖊️ a pen</td><td>pens</td><td>use</td><td>use a pen</td></tr>'+
      '<tr><td>📓 a notebook</td><td>notebooks</td><td>open/close</td><td>open a notebook</td></tr>'+
      '<tr><td>📂 a folder</td><td>folders</td><td>share</td><td>share a folder</td></tr>'+
      '<tr><td>🎒 a backpack</td><td>backpacks</td><td>bring</td><td>bring a backpack</td></tr>'+
      '<tr><td>📝 an exercise</td><td>exercises</td><td>do / practice</td><td>do an exercise</td></tr>'+
      '<tr><td>📄 an example</td><td>examples</td><td>look at</td><td>look at the example</td></tr>'+
      '<tr><td>📋 a pencil case</td><td>pencil cases</td><td>pass (me)</td><td>pass me the glue</td></tr>'+
      '<tr><td>📏 a ruler</td><td>rulers</td><td>use</td><td>use a ruler</td></tr>'+
      '<tr><th colspan="4">📌 Plurals Rule</th></tr>'+
      '<tr><td colspan="2">Most: add -s (book → books)</td><td colspan="2">-s/-sh/-ch/-x: add -es (box → boxes)</td></tr>'+
      '</table>',
    theory:'<b>Nouns</b> name people, places and things. Regular plural: add <b>-s</b>: book → books. Words ending in -s, -sh, -ch, -x add <b>-es</b>: box → boxes. Use <b>a/an</b> for singular, no article for plural: a pencil / pencils. <b>Verbs</b> are action words: read, write, open, share.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Objects & Actions", questions:[
      {q:"'I need ___ exercise book.'",opts:["a","an","the","—"],ans:1,explain:"Exercise starts with a vowel → 'an exercise book'."},
      {q:"'There are three ___ on the desk.'",opts:["pen","pens","a pen","pen's"],ans:1,explain:"After a number: plural → pens."},
      {q:"Which verb goes with 'book'?",opts:["eat","run","read","drive"],ans:2,explain:"You read a book."},
      {q:"'She ___ her notebook on the table.'",opts:["open","opens","opening","is open"],ans:1,explain:"She/He/It + verb+s: opens. (Present Simple)"},
      {q:"Which is the correct plural of 'pencil case'?",opts:["pencils case","pencil cases","pencils cases","pencil casies"],ans:1,explain:"Compound nouns: pluralise the last word → pencil cases."},
    ]}]
  },

  // ===== LESSON 5: CLASSROOM LANGUAGE =====
  {
    id:"c5", tab:"Lesson 5", badge:"A1", title:"Classroom Language",
    subtitle:"Instructions, requests and common classroom expressions",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="2">👨‍🏫 Teacher Says (Instructions)</th></tr>'+
      '<tr><td>Go to your house now.</td><td>Pass me the glue, please.</td></tr>'+
      '<tr><td>Lend me your red pen, please.</td><td>Read the examples.</td></tr>'+
      '<tr><td>Look at the board.</td><td>Practice the exercise.</td></tr>'+
      '<tr><td>Listen to the teacher.</td><td>Open your book to page 5.</td></tr>'+
      '<tr><td>Write your homework.</td><td>Share your pencil.</td></tr>'+
      '<tr><td>Don\'t talk!</td><td>Don\'t run!</td></tr>'+
      '<tr><th colspan="2">🙋 Student Asks (Classroom Requests)</th></tr>'+
      '<tr><td>Can you repeat that, please?</td><td>How do you spell ___?</td></tr>'+
      '<tr><td>What does ___ mean?</td><td>Can I go to the bathroom?</td></tr>'+
      '<tr><td>I don\'t understand.</td><td>Can you speak more slowly?</td></tr>'+
      '<tr><th colspan="2">📌 Imperative = Base Verb (no subject)</th></tr>'+
      '<tr><td>✅ Open your book.</td><td>❌ Don\'t Open your book.</td></tr>'+
      '<tr><td>✅ Don\'t talk! (negative)</td><td>✅ Pass me the book, please. (polite)</td></tr>'+
      '</table>',
    theory:'<b>Imperatives</b> use the <b>base verb</b> — no subject. Affirmative: <i>Open your book.</i> Negative: <b>Don\'t</b> + verb: <i>Don\'t run!</i> Polite: add <b>"please"</b>: <i>Pass me the book, please.</i> Students can ask for help: <i>Can you repeat that? I don\'t understand.</i>',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Classroom Language", questions:[
      {q:"'___ me the book, please.'",opts:["Go","Pass","Listen","Read"],ans:1,explain:"Pass = give/hand over. Pass me the book, please."},
      {q:"'___ at the examples on the board.'",opts:["Listen","Pass","Look","Write"],ans:2,explain:"Look at = observe. Look at the examples."},
      {q:"How does a student ask to repeat something?",opts:["Repeat again!","Can you repeat that, please?","Say it more!","You repeat please!"],ans:1,explain:"Polite request: Can you repeat that, please?"},
      {q:"Correct negative instruction:",opts:["Not talk!","No talk!","Don't talk!","Doesn't talk!"],ans:2,explain:"Negative imperative: Don't + base verb."},
      {q:"'What does ___ mean?'",opts:["this word","this words","those word","the words this"],ans:0,explain:"Asking for meaning: What does this word mean?"},
    ]}]
  },

  // ===== LESSON 6: PERSONAL INFORMATION Q&A =====
  {
    id:"c6", tab:"Lesson 6", badge:"A1", title:"Personal Information — Questions & Answers",
    subtitle:"Asking and answering questions about yourself",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Question Word</th><th>Question</th><th>Answer</th></tr>'+
      '<tr><td><b>What</b></td><td>What is your name?</td><td>My name is Ana. / I\'m Ana.</td></tr>'+
      '<tr><td><b>How old</b></td><td>How old are you?</td><td>I am 14 years old.</td></tr>'+
      '<tr><td><b>Where</b></td><td>Where are you from?</td><td>I\'m from Argentina.</td></tr>'+
      '<tr><td><b>Where</b></td><td>Where do you live?</td><td>I live in Buenos Aires.</td></tr>'+
      '<tr><td><b>When</b></td><td>When is your birthday?</td><td>My birthday is in July. / It\'s on July 15th.</td></tr>'+
      '<tr><td><b>What</b></td><td>What is your favourite colour?</td><td>My favourite colour is pink.</td></tr>'+
      '<tr><td><b>What</b></td><td>What do you do?</td><td>I am a student.</td></tr>'+
      '<tr><td><b>What</b></td><td>What languages do you speak?</td><td>I speak Spanish and English.</td></tr>'+
      '<tr><td><b>How</b></td><td>How are you?</td><td>I\'m fine, thank you.</td></tr>'+
      '<tr><td><b>What</b></td><td>What is your phone number?</td><td>My number is 1234-5678.</td></tr>'+
      '<tr><th colspan="3">📌 Greetings</th></tr>'+
      '<tr><td>☀️ Morning</td><td>Good morning!</td><td>Nice to meet you!</td></tr>'+
      '<tr><td>🌤️ Afternoon</td><td>Good afternoon!</td><td>How are you? Fine, thanks.</td></tr>'+
      '<tr><td>🌙 Evening</td><td>Good evening!</td><td>Goodbye! See you!</td></tr>'+
      '</table>',
    theory:'Use <b>question words</b> to ask for specific information. <b>What</b> = things/names. <b>Where</b> = places. <b>When</b> = time/dates. <b>How old</b> = age. <b>How</b> = feelings/manner. Answers use a <b>subject + verb</b> structure: I am... / My name is... / I live in...',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Personal Information", questions:[
      {q:"'___ old are you?' 'I am 14 years old.'",opts:["What","Where","How","When"],ans:2,explain:"How old = asking for age."},
      {q:"'Where ___ you from?' 'I'm from Mexico.'",opts:["do","are","is","am"],ans:1,explain:"Where are you from? (You + are)"},
      {q:"'What ___ your name?'",opts:["am","are","is","be"],ans:2,explain:"Your name = it → is: What is your name?"},
      {q:"Choose the correct answer to 'How are you?'",opts:["I'm from Spain.","I'm 15 years old.","I'm fine, thank you.","My name is Sofia."],ans:2,explain:"How are you? asks about wellbeing → I'm fine, thank you."},
      {q:"'When is your birthday?' '___ July.'",opts:["On","In","At","To"],ans:1,explain:"Months use 'in': My birthday is in July."},
    ]}]
  },

  // ===== LESSON 7: EMOTIONS, FEELINGS & MOOD =====
  {
    id:"c7", tab:"Lesson 7", badge:"A1", title:"Emotions, Feelings & Mood",
    subtitle:"Describing how you feel and asking others",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="2">😊 Positive Feelings</th><th colspan="2">😔 Negative Feelings</th></tr>'+
      '<tr><td>😊 happy</td><td>I am happy today.</td><td>😢 sad</td><td>She is sad.</td></tr>'+
      '<tr><td>😄 excited</td><td>He is excited.</td><td>😠 angry</td><td>They are angry.</td></tr>'+
      '<tr><td>😌 calm</td><td>I feel calm.</td><td>😟 worried</td><td>She is worried.</td></tr>'+
      '<tr><td>🤩 great</td><td>I feel great!</td><td>😥 upset</td><td>He is upset.</td></tr>'+
      '<tr><td>😎 confident</td><td>She feels confident.</td><td>😰 nervous</td><td>I am nervous.</td></tr>'+
      '<tr><th colspan="2">😐 Neutral / Physical</th><th colspan="2">😐 Other</th></tr>'+
      '<tr><td>😴 tired</td><td>I am tired.</td><td>😕 confused</td><td>I am confused.</td></tr>'+
      '<tr><td>🤒 sick</td><td>He is sick.</td><td>😑 bored</td><td>She is bored.</td></tr>'+
      '<tr><td>😐 okay / fine</td><td>I am fine.</td><td>😲 surprised</td><td>They are surprised.</td></tr>'+
      '<tr><th colspan="4">📌 Key Structures</th></tr>'+
      '<tr><td colspan="2">I am + emotion: I am happy.</td><td colspan="2">I feel + emotion: I feel sad.</td></tr>'+
      '<tr><td colspan="2">How are you? → I\'m fine/great/tired.</td><td colspan="2">She looks + emotion: She looks tired.</td></tr>'+
      '</table>',
    theory:'Emotions are <b>adjectives</b> — use them with <b>to be</b>: I <b>am</b> happy. She <b>is</b> tired. Or with <b>feel</b>: I <b>feel</b> nervous. To ask: <b>How are you?</b> or <b>How do you feel?</b> Answers: <i>I\'m fine. / I feel great. / I\'m a bit tired.</i>',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Emotions & Feelings", questions:[
      {q:"'___ are you?' 'I'm a bit tired.'",opts:["What","Who","How","When"],ans:2,explain:"Asking about feelings: How are you?"},
      {q:"'She ___ nervous before the exam.'",opts:["feel","feels","feeling","is feel"],ans:1,explain:"She feels nervous. (She/He/It → feels)"},
      {q:"'They are ___.' (they are smiling and laughing)",opts:["sad","angry","happy","tired"],ans:2,explain:"Smiling and laughing → happy."},
      {q:"'I am ___.' (I can't sleep, I have too much energy)",opts:["tired","excited","bored","sick"],ans:1,explain:"Too much energy, can't sleep → excited."},
      {q:"'He looks ___.' (he is yawning and his eyes are closing)",opts:["happy","angry","tired","excited"],ans:2,explain:"Yawning, eyes closing → tired."},
    ]}]
  },

  // ===== LESSON 8: VERB TO BE =====
  {
    id:"c8", tab:"Lesson 8", badge:"A1", title:"The Verb 'To Be' — Present",
    subtitle:"am, is, are — affirmative, negative and questions",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Subject</th><th>✅ Affirmative</th><th>❌ Negative</th><th>❓ Question</th></tr>'+
      '<tr><td>I</td><td>I <b>am</b> happy. (I\'m)</td><td>I <b>am not</b> (I\'m not)</td><td><b>Am</b> I late?</td></tr>'+
      '<tr><td>You</td><td>You <b>are</b> tall. (You\'re)</td><td>You <b>aren\'t</b></td><td><b>Are</b> you ready?</td></tr>'+
      '<tr><td>He</td><td>He <b>is</b> kind. (He\'s)</td><td>He <b>isn\'t</b></td><td><b>Is</b> he a doctor?</td></tr>'+
      '<tr><td>She</td><td>She <b>is</b> tall. (She\'s)</td><td>She <b>isn\'t</b></td><td><b>Is</b> she happy?</td></tr>'+
      '<tr><td>It</td><td>It <b>is</b> cold. (It\'s)</td><td>It <b>isn\'t</b></td><td><b>Is</b> it hot?</td></tr>'+
      '<tr><td>We</td><td>We <b>are</b> ready. (We\'re)</td><td>We <b>aren\'t</b></td><td><b>Are</b> we late?</td></tr>'+
      '<tr><td>They</td><td>They <b>are</b> friends.</td><td>They <b>aren\'t</b></td><td><b>Are</b> they here?</td></tr>'+
      '<tr><th colspan="4">📌 Key Rules</th></tr>'+
      '<tr><td colspan="2">am → only with I</td><td colspan="2">is → he, she, it (singular)</td></tr>'+
      '<tr><td colspan="2">are → you, we, they (plural)</td><td colspan="2">Contraction: is not = isn\'t, are not = aren\'t</td></tr>'+
      '</table>',
    theory:'<b>TO BE</b> has 3 present forms: <b>am</b> (I only), <b>is</b> (he/she/it), <b>are</b> (you/we/they). Contractions: I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re. Negative: add NOT: isn\'t, aren\'t. Questions: put the verb BEFORE the subject: <i>Are you happy? Is she a teacher?</i>',
    sections:[{type:"mc", label:"✏️ Multiple Choice — To Be", questions:[
      {q:"'The children ___ in the garden.'",opts:["is","am","are","be"],ans:2,explain:"The children = they → are."},
      {q:"'___ she a doctor?'",opts:["Am","Are","Is","Be"],ans:2,explain:"Question with she: Is she a doctor?"},
      {q:"Make negative: 'It ___ cold today.'",opts:["aren't","am not","isn't","don't"],ans:2,explain:"It + isn't: It isn't cold today."},
      {q:"'My parents ___ very kind.'",opts:["is","am","are","be"],ans:2,explain:"My parents = they → are."},
      {q:"'___ you from Spain?' 'Yes, I am.'",opts:["Am","Is","Are","Be"],ans:2,explain:"With 'you': Are you from Spain?"},
    ]}]
  },

  // ===== LESSON 9: HAVE / HAS =====
  {
    id:"c9", tab:"Lesson 9", badge:"A1", title:"Have / Has",
    subtitle:"Expressing possession and using have/has correctly",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Subject</th><th>✅ Affirmative</th><th>❌ Negative</th><th>❓ Question</th></tr>'+
      '<tr><td>I</td><td>I <b>have</b> a pencil.</td><td>I <b>don\'t have</b></td><td><b>Do</b> I have?</td></tr>'+
      '<tr><td>You</td><td>You <b>have</b> a book.</td><td>You <b>don\'t have</b></td><td><b>Do</b> you have?</td></tr>'+
      '<tr><td>He</td><td>He <b>has</b> a backpack.</td><td>He <b>doesn\'t have</b></td><td><b>Does</b> he have?</td></tr>'+
      '<tr><td>She</td><td>She <b>has</b> a pencil case.</td><td>She <b>doesn\'t have</b></td><td><b>Does</b> she have?</td></tr>'+
      '<tr><td>It</td><td>It <b>has</b> a tail.</td><td>It <b>doesn\'t have</b></td><td><b>Does</b> it have?</td></tr>'+
      '<tr><td>We</td><td>We <b>have</b> a dog.</td><td>We <b>don\'t have</b></td><td><b>Do</b> we have?</td></tr>'+
      '<tr><td>They</td><td>They <b>have</b> red folders.</td><td>They <b>don\'t have</b></td><td><b>Do</b> they have?</td></tr>'+
      '<tr><th colspan="4">📌 Key Rules</th></tr>'+
      '<tr><td colspan="2">I/You/We/They → <b>have</b></td><td colspan="2">He/She/It → <b>has</b></td></tr>'+
      '<tr><td colspan="2">Negative: don\'t/doesn\'t + <b>have</b> (base verb)</td><td colspan="2">❌ She doesn\'t <u>has</u> → ✅ She doesn\'t <b>have</b></td></tr>'+
      '</table>',
    theory:'Use <b>have</b> to show possession. <b>He/She/It</b> → <b>has</b>. Everyone else → <b>have</b>. Negative: <b>don\'t have</b> (I/you/we/they) / <b>doesn\'t have</b> (he/she/it). After doesn\'t, ALWAYS use the <b>base verb "have"</b> — never "has".',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Have / Has", questions:[
      {q:"'She ___ a blue backpack.'",opts:["have","has","is have","are have"],ans:1,explain:"She/He/It → has. She has a blue backpack."},
      {q:"'___ you have a ruler?' 'Yes, I do.'",opts:["Are","Is","Do","Has"],ans:2,explain:"Have questions with I/you/we/they: Do you have?"},
      {q:"'He ___ a pencil case.' (negative)",opts:["don't have","doesn't has","doesn't have","hasn't"],ans:2,explain:"He + doesn't have (base verb). He doesn't have a pencil case."},
      {q:"'We ___ a green folder.'",opts:["has","have","don't has","does have"],ans:1,explain:"We → have. We have a green folder."},
      {q:"'___ she have a red pen?'",opts:["Do","Does","Is","Has"],ans:1,explain:"She/He/It questions: Does she have?"},
    ]}]
  },

  // ===== LESSON 10: ARTICLES & DEMONSTRATIVES =====
  {
    id:"c10", tab:"Lesson 10", badge:"A1", title:"Articles & Demonstratives",
    subtitle:"a, an, the — this, that, these, those",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="3">📌 Indefinite Articles</th></tr>'+
      '<tr><th>Article</th><th>When to use</th><th>Examples</th></tr>'+
      '<tr><td><b>a</b></td><td>consonant sounds</td><td>a book, a red pen, a car</td></tr>'+
      '<tr><td><b>an</b></td><td>vowel sounds (a,e,i,o,u)</td><td>an apple, an orange, an umbrella</td></tr>'+
      '<tr><th colspan="3">📌 Definite Article</th></tr>'+
      '<tr><td><b>the</b></td><td>specific/unique things</td><td>the sun, the Eiffel Tower, the book on my desk</td></tr>'+
      '<tr><th colspan="3">📌 Demonstratives</th></tr>'+
      '<tr><th></th><th>Near (👈 here)</th><th>Far (👉 over there)</th></tr>'+
      '<tr><td><b>Singular</b></td><td><b>this</b> book</td><td><b>that</b> book</td></tr>'+
      '<tr><td><b>Plural</b></td><td><b>these</b> books</td><td><b>those</b> books</td></tr>'+
      '<tr><th colspan="3">⚠️ Common Mistakes</th></tr>'+
      '<tr><td colspan="3">❌ I need a umbrella → ✅ I need <b>an</b> umbrella (vowel sound!)</td></tr>'+
      '<tr><td colspan="3">❌ The life is beautiful → ✅ <b>Life</b> is beautiful (general ideas: no article)</td></tr>'+
      '</table>',
    theory:'<b>a</b> = one of many things (consonant sounds): a cat, a dog. <b>an</b> = before vowel sounds: an apple, an umbrella. <b>the</b> = specific things we both know about: the sun, the teacher (our teacher). <b>This/these</b> = close to you. <b>That/those</b> = far from you.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Articles & Demonstratives", questions:[
      {q:"'I need ___ umbrella.'",opts:["a","an","the","—"],ans:1,explain:"Umbrella starts with vowel sound → an umbrella."},
      {q:"'Look at ___ birds over there!'",opts:["this","that","these","those"],ans:3,explain:"Far away + plural → those."},
      {q:"'___ Eiffel Tower is in Paris.'",opts:["A","An","The","—"],ans:2,explain:"Unique/specific → the: The Eiffel Tower."},
      {q:"'Is ___ your book?' (the book is in your hand)",opts:["that","those","this","these"],ans:2,explain:"Near + singular → this."},
      {q:"'___ apple a day keeps the doctor away.'",opts:["A","An","The","—"],ans:1,explain:"Apple starts with vowel sound → an."},
    ]}]
  },

  // ===== LESSON 11: PRESENT SIMPLE =====
  {
    id:"c11", tab:"Lesson 11", badge:"A1-A2", title:"Present Simple",
    subtitle:"Habits, routines and general truths",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Subject</th><th>✅ Affirmative</th><th>❌ Negative</th><th>❓ Question</th></tr>'+
      '<tr><td>I</td><td>I <b>play</b>.</td><td>I <b>don\'t play</b>.</td><td><b>Do</b> I play?</td></tr>'+
      '<tr><td>You</td><td>You <b>play</b>.</td><td>You <b>don\'t play</b>.</td><td><b>Do</b> you play?</td></tr>'+
      '<tr><td>He/She/It</td><td>She <b>plays</b>.</td><td>She <b>doesn\'t play</b>.</td><td><b>Does</b> she play?</td></tr>'+
      '<tr><td>We/They</td><td>They <b>play</b>.</td><td>They <b>don\'t play</b>.</td><td><b>Do</b> they play?</td></tr>'+
      '<tr><th colspan="4">📌 3rd Person Spelling Rules</th></tr>'+
      '<tr><td>Most verbs</td><td colspan="3">add -s: work→works, read→reads</td></tr>'+
      '<tr><td>-ch/-sh/-ss/-o/-x</td><td colspan="3">add -es: watch→watches, go→goes, do→does</td></tr>'+
      '<tr><td>consonant+y</td><td colspan="3">drop y, add -ies: study→studies, carry→carries</td></tr>'+
      '<tr><th colspan="4">📌 Time Expressions</th></tr>'+
      '<tr><td colspan="2">always, usually, often, sometimes</td><td colspan="2">every day/week/morning, never</td></tr>'+
      '</table>',
    theory:'<b>Present Simple</b> = habits, routines, general truths. With <b>he/she/it</b>: add <b>-s/-es</b>. Negative: <b>don\'t</b> (I/you/we/they) or <b>doesn\'t</b> (he/she/it) + base verb. Questions: <b>Do/Does</b> + subject + base verb. Key words: always, every day, usually, never.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Present Simple", questions:[
      {q:"'She ___ to school by bus every day.'",opts:["go","goes","going","gos"],ans:1,explain:"She/He/It → add -es: goes."},
      {q:"'___ he play football on Saturdays?'",opts:["Do","Does","Is","Are"],ans:1,explain:"Questions with he/she/it: Does he play?"},
      {q:"'They ___ like horror movies.' (negative)",opts:["doesn't","don't","aren't","isn't"],ans:1,explain:"They → don't: They don't like."},
      {q:"'My mother ___ English very well.'",opts:["speak","speaks","speaking","speakes"],ans:1,explain:"My mother = she → speaks (add -s)."},
      {q:"'He ___ TV every evening.' (watch)",opts:["watch","watchs","watches","watching"],ans:2,explain:"Watch → watches (-ch adds -es)."},
    ]}]
  },

  // ===== LESSON 12: PRESENT CONTINUOUS =====
  {
    id:"c12", tab:"Lesson 12", badge:"A2", title:"Present Continuous",
    subtitle:"Actions happening right now",
    chart:'<table class="grammar-chart">'+
      '<tr><th>Subject</th><th>✅ Affirmative</th><th>❌ Negative</th><th>❓ Question</th></tr>'+
      '<tr><td>I</td><td>I <b>am reading</b>.</td><td>I <b>\'m not reading</b>.</td><td><b>Am</b> I reading?</td></tr>'+
      '<tr><td>He/She/It</td><td>She <b>is cooking</b>.</td><td>She <b>isn\'t cooking</b>.</td><td><b>Is</b> she cooking?</td></tr>'+
      '<tr><td>You/We/They</td><td>They <b>are playing</b>.</td><td>They <b>aren\'t playing</b>.</td><td><b>Are</b> they playing?</td></tr>'+
      '<tr><th colspan="4">📌 Spelling Rules for -ing</th></tr>'+
      '<tr><td>Most verbs</td><td colspan="3">add -ing: reading, playing, going, listening</td></tr>'+
      '<tr><td>-e ending</td><td colspan="3">drop e, add -ing: make→making, write→writing</td></tr>'+
      '<tr><td>CVC (short)</td><td colspan="3">double consonant: run→running, sit→sitting, swim→swimming</td></tr>'+
      '<tr><th colspan="4">📌 Time Words</th></tr>'+
      '<tr><td colspan="4">now · right now · at the moment · Look! · Listen! · currently</td></tr>'+
      '</table>',
    theory:'<b>Present Continuous</b> = actions happening <b>right now</b>. Structure: am/is/are + verb<b>-ing</b>. Key signal words: <b>now, right now, at the moment, Look!</b>. Do NOT use with: know, like, hate, want, need (state verbs). Contractions: I\'m, she\'s, they\'re.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Present Continuous", questions:[
      {q:"'Look! She ___ in the rain.'",opts:["dance","dances","is dancing","dancing"],ans:2,explain:"Right now → Present Continuous: is dancing."},
      {q:"'___ they watching TV at the moment?'",opts:["Do","Does","Are","Is"],ans:2,explain:"They + Present Continuous question: Are they?"},
      {q:"'He ___ his room right now.' (clean)",opts:["clean","cleans","is cleaning","cleaned"],ans:2,explain:"Right now → is cleaning."},
      {q:"'I ___ studying for my exam.'",opts:["am","is","are","be"],ans:0,explain:"I + am: I am studying."},
      {q:"'We ___ for the bus.' (wait)",opts:["wait","waits","are waiting","were wait"],ans:2,explain:"We + are + waiting: We are waiting."},
    ]}]
  },

  // ===== LESSON 13: PAST SIMPLE =====
  {
    id:"c13", tab:"Lesson 13", badge:"A2", title:"Past Simple",
    subtitle:"Completed actions in the past",
    chart:'<table class="grammar-chart">'+
      '<tr><th colspan="4">📌 Regular Verbs: base verb + -ed</th></tr>'+
      '<tr><td>play → <b>played</b></td><td>work → <b>worked</b></td><td>cook → <b>cooked</b></td><td>walk → <b>walked</b></td></tr>'+
      '<tr><td>watch → <b>watched</b></td><td>listen → <b>listened</b></td><td>open → <b>opened</b></td><td>pass → <b>passed</b></td></tr>'+
      '<tr><th colspan="4">📌 Irregular Verbs (must be memorised!)</th></tr>'+
      '<tr><td>go → <b>went</b></td><td>come → <b>came</b></td><td>eat → <b>ate</b></td><td>see → <b>saw</b></td></tr>'+
      '<tr><td>have → <b>had</b></td><td>make → <b>made</b></td><td>buy → <b>bought</b></td><td>do → <b>did</b></td></tr>'+
      '<tr><td>write → <b>wrote</b></td><td>read → <b>read</b></td><td>say → <b>said</b></td><td>take → <b>took</b></td></tr>'+
      '<tr><th colspan="4">📌 Structure</th></tr>'+
      '<tr><td colspan="2">✅ She <b>went</b> home.</td><td colspan="2">❌ She <b>didn\'t go</b> home.</td></tr>'+
      '<tr><td colspan="4">❓ <b>Did</b> she go home? — Yes, she did. / No, she didn\'t.</td></tr>'+
      '<tr><th colspan="4">📌 Time Words</th></tr>'+
      '<tr><td colspan="4">yesterday · last week/month/year · ago · in 2020 · this morning</td></tr>'+
      '</table>',
    theory:'<b>Past Simple</b> = completed actions. Regular: verb + <b>-ed</b> (played, worked). Irregular: special forms you must memorise (go→went, see→saw). Negative: <b>didn\'t</b> + base verb (NOT past form). Questions: <b>Did</b> + subject + base verb. Key words: yesterday, last, ago.',
    sections:[{type:"mc", label:"✏️ Multiple Choice — Past Simple", questions:[
      {q:"'She ___ a cake yesterday.'",opts:["make","makes","made","making"],ans:2,explain:"Make → made (irregular). Yesterday = past."},
      {q:"'___ you at the party last night?'",opts:["Are","Were","Do","Did"],ans:1,explain:"Past of 'are' = 'were': Were you at the party?"},
      {q:"'We ___ see the movie.' (negative)",opts:["don't","doesn't","didn't","weren't"],ans:2,explain:"Past negative: didn't + base verb."},
      {q:"'He ___ football in the park on Sunday.'",opts:["played","plaied","plaid","playd"],ans:0,explain:"Play + -ed → played. Regular verb."},
      {q:"'I ___ to the supermarket this morning.'",opts:["go","goes","went","going"],ans:2,explain:"This morning = past. Go → went (irregular)."},
    ]}]
  },
];
