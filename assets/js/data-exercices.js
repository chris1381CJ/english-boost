/* ==========================================================================
   English Boost — Exercices
   Types : qcm | trou (texte à trous) | corr (corriger la faute)
           trad (traduction) | ordre (remettre dans l'ordre)
   Le champ "sol" contient toutes les réponses acceptées.
   ========================================================================== */

window.EXERCICES = {};

/* ------------------------------ BE / HAVE ------------------------------- */
window.EXERCICES["be-have"] = [
  { t:"trou", phrase:"I ___ fifteen years old.", indice:"be", sol:["am","'m"], fr:"J'ai quinze ans.",
    exp:"L'âge s'exprime avec BE : I am 15." },
  { t:"trou", phrase:"My parents ___ teachers.", indice:"be", sol:["are"], fr:"Mes parents sont professeurs.",
    exp:"« Parents » est un pluriel → are." },
  { t:"qcm", q:"Comment traduire « J'ai froid » ?", options:["I have cold.","I am cold.","It is cold to me.","I have got cold."], sol:1,
    exp:"Froid, faim, soif, peur, chaud : toujours avec BE. I am cold." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["She haven't got a brother.","She doesn't has a brother.","She hasn't got a brother.","She don't have a brother."], sol:2,
    exp:"HAVE GOT à la 3e personne → has got, négation hasn't got. On pourrait aussi dire « She doesn't have a brother »." },
  { t:"corr", phrase:"I am agree with you.", sol:["i agree with you"], 
    exp:"« Agree » est un verbe : I agree. Il ne se construit jamais avec BE." },
  { t:"corr", phrase:"There is thirty students in my class.", sol:["there are thirty students in my class"],
    exp:"« Students » est au pluriel → there are." },
  { t:"trou", phrase:"___ you tired yesterday evening?", indice:"be, au passé", sol:["were"], fr:"Étais-tu fatigué hier soir ?",
    exp:"BE au prétérit : was (I/he/she/it) et were (you/we/they)." },
  { t:"trou", phrase:"He ___ at home last night, he was at the cinema.", indice:"be, négatif, passé", sol:["wasn't","was not"], fr:"Il n'était pas chez lui hier soir.",
    exp:"He → was, négation → wasn't." },
  { t:"trad", fr:"Est-ce que tu as un stylo ? (avec « have got »)", sol:["have you got a pen","have you got a pen?"],
    exp:"Have + sujet + got : Have you got a pen?" },
  { t:"ordre", mots:["is","There","in","a","problem","exercise","this"], sol:"There is a problem in this exercise",
    exp:"There is + singulier. L'ordre est : there is + groupe nominal + complément de lieu." }
];

/* ---------------------------- PRÉSENT SIMPLE ---------------------------- */
window.EXERCICES["present-simple"] = [
  { t:"trou", phrase:"My sister ___ the piano every day.", indice:"play", sol:["plays"], fr:"Ma sœur joue du piano tous les jours.",
    exp:"3e personne du singulier → plays (voyelle + y : on garde le y)." },
  { t:"trou", phrase:"He ___ TV after dinner.", indice:"watch", sol:["watches"], fr:"Il regarde la télé après le dîner.",
    exp:"Verbe en -ch → on ajoute -es : watches." },
  { t:"trou", phrase:"She ___ maths at university.", indice:"study", sol:["studies"], fr:"Elle étudie les maths à l'université.",
    exp:"Consonne + y → y devient ies : studies." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["He doesn't likes fish.","He don't like fish.","He doesn't like fish.","He not like fish."], sol:2,
    exp:"Après doesn't, le verbe reste à la base verbale : doesn't like." },
  { t:"qcm", q:"Choisis la question correcte.", options:["Does your brother plays rugby?","Do your brother play rugby?","Does your brother play rugby?","Your brother plays rugby?"], sol:2,
    exp:"Does + sujet + base verbale. Le -s est porté par « does »." },
  { t:"corr", phrase:"My father go to work by train.", sol:["my father goes to work by train"],
    exp:"3e personne du singulier : go → goes (verbe en -o → -es)." },
  { t:"corr", phrase:"I go always to bed at ten.", sol:["i always go to bed at ten"],
    exp:"L'adverbe de fréquence se place avant le verbe : I always go." },
  { t:"trou", phrase:"They ___ live in London, they live in Manchester.", indice:"négation", sol:["don't","do not"], fr:"Ils n'habitent pas à Londres.",
    exp:"They → don't." },
  { t:"trad", fr:"Elle ne mange jamais de viande.", sol:["she never eats meat"],
    exp:"« Never » est déjà négatif : pas de doesn't. Et le -s reste : she never eats." },
  { t:"ordre", mots:["do","What","time","get","you","up","?"], sol:"What time do you get up ?",
    exp:"Mot interrogatif + auxiliaire + sujet + verbe." }
];

/* ---------------------------- PRÉSENT CONTINU --------------------------- */
window.EXERCICES["present-continu"] = [
  { t:"trou", phrase:"Be quiet! The baby ___ .", indice:"sleep", sol:["is sleeping","'s sleeping"], fr:"Chut ! Le bébé dort.",
    exp:"Action en cours → BE + V-ing : is sleeping." },
  { t:"trou", phrase:"Look, it ___ again!", indice:"rain", sol:["is raining","'s raining"], fr:"Regarde, il pleut encore !",
    exp:"« Look! » signale une action en cours." },
  { t:"qcm", q:"Quelle est la forme en -ing correcte de « to run » ?", options:["runing","runing'","running","runnning"], sol:2,
    exp:"Une syllabe, consonne-voyelle-consonne → on double la consonne finale : running." },
  { t:"qcm", q:"Quelle est la forme en -ing correcte de « to make » ?", options:["makeing","making","makking","makin"], sol:1,
    exp:"Le -e muet disparaît devant -ing : making." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["I am knowing the answer.","I know the answer.","I knowing the answer.","I do knowing the answer."], sol:1,
    exp:"« Know » est un verbe d'état : il ne se met jamais au présent continu." },
  { t:"corr", phrase:"She working in the garden right now.", sol:["she is working in the garden right now","she's working in the garden right now"],
    exp:"Il manque l'auxiliaire BE : she is working." },
  { t:"corr", phrase:"They are wanting a new car.", sol:["they want a new car"],
    exp:"« Want » est un verbe d'état → présent simple." },
  { t:"trou", phrase:"What ___ you doing at the moment?", indice:"auxiliaire", sol:["are"], fr:"Que fais-tu en ce moment ?",
    exp:"Question au présent continu : mot interrogatif + BE + sujet + V-ing." },
  { t:"trad", fr:"Je ne travaille pas aujourd'hui.", sol:["i am not working today","i'm not working today"],
    exp:"Période actuelle → présent continu, négation avec am not." },
  { t:"ordre", mots:["are","We","to","moving","Lyon","July","in"], sol:"We are moving to Lyon in July",
    exp:"Projet organisé → présent continu à valeur de futur." }
];

/* ------------------------- SIMPLE VS CONTINU ---------------------------- */
window.EXERCICES["simple-vs-continu"] = [
  { t:"qcm", q:"« I ___ football every Saturday. »", options:["play","am playing","plays","am play"], sol:0,
    exp:"« Every Saturday » = habitude → présent simple." },
  { t:"qcm", q:"« Don't disturb him, he ___ for his test. »", options:["revises","revise","is revising","revising"], sol:2,
    exp:"Action en cours maintenant → présent continu." },
  { t:"qcm", q:"« Water ___ at 100 degrees. »", options:["is boiling","boils","boil","are boiling"], sol:1,
    exp:"Vérité générale → présent simple." },
  { t:"qcm", q:"Que signifie « What do you do? »", options:["Que fais-tu là maintenant ?","Quel est ton métier ?","Qu'as-tu fait ?","Que vas-tu faire ?"], sol:1,
    exp:"What do you do? = quel est ton métier ? — What are you doing? = que fais-tu maintenant ?" },
  { t:"trou", phrase:"My mother is a nurse; she ___ in a hospital.", indice:"work", sol:["works"], fr:"Ma mère est infirmière ; elle travaille à l'hôpital.",
    exp:"Situation permanente → présent simple." },
  { t:"trou", phrase:"She usually finishes at 5, but this week she ___ late.", indice:"work", sol:["is working","'s working"], fr:"…mais cette semaine elle travaille tard.",
    exp:"« This week » = situation temporaire → présent continu." },
  { t:"corr", phrase:"I am going to the cinema every weekend.", sol:["i go to the cinema every weekend"],
    exp:"« Every weekend » = habitude → présent simple." },
  { t:"corr", phrase:"Listen! Someone knocks at the door.", sol:["listen! someone is knocking at the door","listen someone is knocking at the door"],
    exp:"« Listen! » signale une action en cours → présent continu." },
  { t:"trad", fr:"Je suis en train de réviser mon anglais.", sol:["i am revising my english","i'm revising my english"],
    exp:"« Être en train de » se traduit toujours par le présent continu." },
  { t:"trad", fr:"Il ne mange jamais de légumes.", sol:["he never eats vegetables"],
    exp:"Habitude → présent simple, et never sans auxiliaire." }
];

/* ------------------------------ QUESTIONS ------------------------------- */
window.EXERCICES["questions"] = [
  { t:"qcm", q:"Quelle question est correcte ?", options:["Where you live?","Where do you live?","Where do you lives?","Where live you?"], sol:1,
    exp:"Mot interrogatif + auxiliaire + sujet + base verbale." },
  { t:"qcm", q:"« ___ broke the window? » (on cherche le coupable)", options:["Who did break","Who breaks","Who broke","Whom did break"], sol:2,
    exp:"Question sur le sujet → pas d'auxiliaire : Who broke the window?" },
  { t:"qcm", q:"Complète : « ___ money have you got? »", options:["How many","How much","How long","How"], sol:1,
    exp:"« Money » est indénombrable → How much." },
  { t:"trou", phrase:"___ is your favourite subject?", indice:"mot interrogatif", sol:["what"], fr:"Quelle est ta matière préférée ?",
    exp:"On demande une chose parmi un ensemble ouvert → What." },
  { t:"trou", phrase:"___ are you late? — Because I missed the bus.", indice:"mot interrogatif", sol:["why"], fr:"Pourquoi es-tu en retard ?",
    exp:"La réponse commence par « because » → la question est en Why." },
  { t:"corr", phrase:"Do you know where is the station?", sol:["do you know where the station is"],
    exp:"Question indirecte → ordre sujet + verbe : where the station is." },
  { t:"corr", phrase:"Did she went to school yesterday?", sol:["did she go to school yesterday"],
    exp:"Après « did », base verbale : go." },
  { t:"trou", phrase:"You're French, ___ you? (question tag)", indice:"auxiliaire à la forme négative", sol:["aren't","are not"], fr:"Tu es français, n'est-ce pas ?",
    exp:"Phrase affirmative avec « are » → tag négatif : aren't you?" },
  { t:"trad", fr:"À quelle heure commence le film ?", sol:["what time does the film start","when does the film start","what time does the film begin"],
    exp:"What time + does + sujet + base verbale." },
  { t:"ordre", mots:["have","How","brothers","many","got","you","?"], sol:"How many brothers have you got ?",
    exp:"How many + nom pluriel + auxiliaire + sujet." }
];

/* ------------------------------ NÉGATION -------------------------------- */
window.EXERCICES["negation"] = [
  { t:"trou", phrase:"She ___ like horror films.", indice:"négation, présent", sol:["doesn't","does not"], fr:"Elle n'aime pas les films d'horreur.",
    exp:"3e personne du singulier → doesn't + base verbale." },
  { t:"trou", phrase:"We ___ go out last night.", indice:"négation, passé", sol:["didn't","did not"], fr:"Nous ne sommes pas sortis hier soir.",
    exp:"Prétérit négatif → didn't + base verbale." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["I don't know nothing.","I don't know anything.","I don't know something.","I know not anything."], sol:1,
    exp:"Une seule négation par phrase : don't … anything." },
  { t:"qcm", q:"Complète : « There is ___ milk left. »", options:["not","no","never","any"], sol:1,
    exp:"« No » se place directement devant un nom." },
  { t:"corr", phrase:"He doesn't never help me.", sol:["he never helps me"],
    exp:"« Never » est déjà négatif : on supprime doesn't et on remet le -s." },
  { t:"corr", phrase:"I haven't got no money.", sol:["i haven't got any money","i have no money","i haven't any money"],
    exp:"Double négation interdite : haven't got any money." },
  { t:"trou", phrase:"There isn't ___ bread left.", indice:"some / any", sol:["any"], fr:"Il ne reste pas de pain.",
    exp:"Dans une négation, some devient any." },
  { t:"trad", fr:"Je ne suis pas d'accord avec toi.", sol:["i don't agree with you","i do not agree with you","i disagree with you"],
    exp:"« Agree » est un verbe → négation avec don't." },
  { t:"trad", fr:"Personne n'est venu.", sol:["nobody came","no one came"],
    exp:"« Nobody » est déjà négatif et sujet : le verbe reste affirmatif." },
  { t:"ordre", mots:["won't","I","tell","anybody"], sol:"I won't tell anybody",
    exp:"will not = won't, et une seule négation → anybody." }
];

/* ------------------------------- PRÉTÉRIT ------------------------------- */
window.EXERCICES["preterit"] = [
  { t:"trou", phrase:"We ___ to Spain last summer.", indice:"go", sol:["went"], fr:"Nous sommes allés en Espagne l'été dernier.",
    exp:"go → went (irrégulier). « Last summer » impose le prétérit." },
  { t:"trou", phrase:"She ___ her keys yesterday.", indice:"lose", sol:["lost"], fr:"Elle a perdu ses clés hier.",
    exp:"lose → lost." },
  { t:"trou", phrase:"They ___ football for two hours.", indice:"play", sol:["played"], fr:"Ils ont joué au foot pendant deux heures.",
    exp:"Verbe régulier : play → played." },
  { t:"trou", phrase:"I ___ very hard for that exam.", indice:"study", sol:["studied"], fr:"J'ai travaillé très dur pour cet examen.",
    exp:"Consonne + y → ied : studied." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["I didn't saw him.","I didn't see him.","I didn't seen him.","I not saw him."], sol:1,
    exp:"Après « didn't », base verbale : see." },
  { t:"qcm", q:"Quel est le prétérit de « to buy » ?", options:["buyed","bought","brought","buied"], sol:1,
    exp:"buy → bought → bought. Ne pas confondre avec bring → brought." },
  { t:"corr", phrase:"Did you went to the party?", sol:["did you go to the party"],
    exp:"Did + sujet + base verbale." },
  { t:"corr", phrase:"He stoped the car.", sol:["he stopped the car"],
    exp:"Une syllabe consonne-voyelle-consonne → on double la consonne : stopped." },
  { t:"trad", fr:"Quand as-tu vu ce film ?", sol:["when did you see this film","when did you see that film","when did you watch this film"],
    exp:"When + did + sujet + base verbale." },
  { t:"ordre", mots:["used","I","play","to","the","piano"], sol:"I used to play the piano",
    exp:"used to + base verbale = habitude passée révolue." }
];

/* --------------------------- PRÉTÉRIT CONTINU --------------------------- */
window.EXERCICES["preterit-continu"] = [
  { t:"trou", phrase:"At 8 p.m. yesterday I ___ dinner.", indice:"have", sol:["was having"], fr:"Hier à 20 h, je dînais.",
    exp:"Action en cours à un moment précis du passé → was + V-ing." },
  { t:"trou", phrase:"They ___ TV when I arrived.", indice:"watch", sol:["were watching"], fr:"Ils regardaient la télé quand je suis arrivé.",
    exp:"Action longue → prétérit continu ; action courte (arrived) → prétérit simple." },
  { t:"qcm", q:"« While I ___ my homework, the phone rang. »", options:["did","was doing","have done","am doing"], sol:1,
    exp:"While + action longue → prétérit continu." },
  { t:"qcm", q:"« She was reading when the lights ___ out. »", options:["were going","went","was going","have gone"], sol:1,
    exp:"L'événement bref qui interrompt se met au prétérit simple." },
  { t:"corr", phrase:"It rained when we left the house.", sol:["it was raining when we left the house"],
    exp:"La pluie est le décor (action longue) → prétérit continu." },
  { t:"corr", phrase:"What you were doing at ten o'clock?", sol:["what were you doing at ten o'clock"],
    exp:"Dans une question, l'auxiliaire passe avant le sujet : were you doing." },
  { t:"trou", phrase:"I ___ listening, sorry. Can you repeat?", indice:"négation", sol:["wasn't","was not"], fr:"Je n'écoutais pas, désolé.",
    exp:"I → was, négation → wasn't." },
  { t:"trad", fr:"Il pleuvait, alors nous sommes restés à la maison.", sol:["it was raining so we stayed at home","it was raining, so we stayed at home","it was raining so we stayed home"],
    exp:"Décor → prétérit continu ; conséquence ponctuelle → prétérit simple." },
  { t:"ordre", mots:["was","The","shining","sun","and","were","the","birds","singing"], sol:"The sun was shining and the birds were singing",
    exp:"Deux actions qui plantent le décor → prétérit continu." },
  { t:"qcm", q:"Quelle phrase raconte une SUITE d'actions ?", options:["I was waking up, was getting dressed and was leaving.","I woke up, got dressed and left.","I was waking up and left.","I wake up, get dressed and leave."], sol:1,
    exp:"Une succession d'actions terminées se raconte au prétérit simple." }
];

/* ---------------------------- PRESENT PERFECT --------------------------- */
window.EXERCICES["present-perfect"] = [
  { t:"trou", phrase:"I ___ my keys — I can't get in!", indice:"lose", sol:["have lost","'ve lost"], fr:"J'ai perdu mes clés.",
    exp:"Résultat visible maintenant → present perfect." },
  { t:"trou", phrase:"She ___ in Bristol since 2019.", indice:"live", sol:["has lived","'s lived"], fr:"Elle habite à Bristol depuis 2019.",
    exp:"Action commencée dans le passé et toujours vraie → present perfect." },
  { t:"qcm", q:"Complète : « I have known him ___ five years. »", options:["since","for","during","ago"], sol:1,
    exp:"For + durée (five years). Since + point de départ (2019, Monday)." },
  { t:"qcm", q:"Complète : « We haven't seen each other ___ last Christmas. »", options:["for","since","ago","during"], sol:1,
    exp:"« Last Christmas » est un point de départ précis → since." },
  { t:"qcm", q:"Quelle phrase signifie « Il vient d'arriver » ?", options:["He arrives now.","He has just arrived.","He is arriving.","He arrived just."], sol:1,
    exp:"just + participe passé = venir de." },
  { t:"corr", phrase:"I live in this town since ten years.", sol:["i have lived in this town for ten years","i've lived in this town for ten years"],
    exp:"« Depuis » + situation actuelle → present perfect, et « ten years » est une durée → for." },
  { t:"corr", phrase:"Have you ever went to Scotland?", sol:["have you ever been to scotland","have you ever gone to scotland"],
    exp:"Après have, il faut le participe passé : been (aller et revenir)." },
  { t:"trou", phrase:"He hasn't finished his homework ___ .", indice:"already / yet", sol:["yet"], fr:"Il n'a pas encore fini ses devoirs.",
    exp:"Yet s'emploie en fin de phrase négative ou interrogative." },
  { t:"trad", fr:"Je n'ai jamais vu ce film.", sol:["i have never seen this film","i've never seen this film","i have never seen that film","i've never seen that film"],
    exp:"Expérience de vie → present perfect avec never." },
  { t:"ordre", mots:["have","How","you","long","known","her","?"], sol:"How long have you known her ?",
    exp:"How long + present perfect pour une durée qui continue." }
];

/* ------------------------ PERFECT VS PRÉTÉRIT --------------------------- */
window.EXERCICES["perfect-vs-preterit"] = [
  { t:"qcm", q:"« I ___ that film last night. »", options:["have seen","saw","see","had seen"], sol:1,
    exp:"« Last night » = moment précis → prétérit." },
  { t:"qcm", q:"« ___ you ever ___ sushi? »", options:["Did / eat","Have / eaten","Have / ate","Do / eat"], sol:1,
    exp:"Expérience de vie avec ever → present perfect : Have you ever eaten…?" },
  { t:"qcm", q:"« She ___ to Ireland in 2022. »", options:["has been","went","has gone","goes"], sol:1,
    exp:"Une date précise interdit le present perfect." },
  { t:"qcm", q:"« We ___ each other for ten years. »", options:["know","knew","have known","are knowing"], sol:2,
    exp:"For + durée qui continue → present perfect." },
  { t:"trou", phrase:"I ___ him two years ago.", indice:"meet", sol:["met"], fr:"Je l'ai rencontré il y a deux ans.",
    exp:"« Ago » impose le prétérit." },
  { t:"trou", phrase:"They ___ just arrived.", indice:"auxiliaire", sol:["have","'ve"], fr:"Ils viennent d'arriver.",
    exp:"just + present perfect : have just arrived = venir d'arriver." },
  { t:"corr", phrase:"I have seen her yesterday.", sol:["i saw her yesterday"],
    exp:"« Yesterday » → prétérit obligatoire." },
  { t:"corr", phrase:"He works here since March.", sol:["he has worked here since march","he's worked here since march","he has been working here since march"],
    exp:"« Depuis mars » et il y travaille encore → present perfect + since." },
  { t:"trad", fr:"As-tu déjà fini ?", sol:["have you finished yet","have you already finished","have you finished yet?"],
    exp:"Bilan sans date → present perfect ; « déjà » en question = yet ou already." },
  { t:"trad", fr:"Nous avons déménagé en 2021.", sol:["we moved in 2021","we moved house in 2021"],
    exp:"Date précise → prétérit." }
];

/* -------------------------------- FUTUR --------------------------------- */
window.EXERCICES["futur"] = [
  { t:"qcm", q:"Le téléphone sonne. Tu dis : « ___ answer it! »", options:["I'm going to","I'll","I answer","I will to"], sol:1,
    exp:"Décision prise sur le moment → will." },
  { t:"qcm", q:"« Look at those black clouds! It ___ rain. »", options:["will","is going to","goes to","shall"], sol:1,
    exp:"Prédiction fondée sur un indice visible → be going to." },
  { t:"qcm", q:"« I ___ Sarah at six, we booked a table. »", options:["will meet","meet","am meeting","would meet"], sol:2,
    exp:"Rendez-vous organisé → présent continu." },
  { t:"trou", phrase:"I'll call you when I ___ home.", indice:"get", sol:["get"], fr:"Je t'appellerai quand je rentrerai.",
    exp:"Après « when », présent, jamais will." },
  { t:"trou", phrase:"If it ___ tomorrow, we'll stay in.", indice:"rain", sol:["rains"], fr:"S'il pleut demain, nous resterons à la maison.",
    exp:"Après « if », présent simple + le -s de la 3e personne." },
  { t:"corr", phrase:"I will to visit my grandparents next week.", sol:["i will visit my grandparents next week","i'll visit my grandparents next week"],
    exp:"will + base verbale, sans « to »." },
  { t:"corr", phrase:"As soon as I will finish, I will call you.", sol:["as soon as i finish, i will call you","as soon as i finish i will call you","as soon as i finish, i'll call you","as soon as i finish i'll call you"],
    exp:"Pas de will après « as soon as »." },
  { t:"trou", phrase:"She ___ study medicine — she has already chosen her university.", indice:"be going to", sol:["is going to","'s going to"], fr:"Elle va étudier la médecine.",
    exp:"Intention déjà décidée → be going to." },
  { t:"trad", fr:"Je ne le dirai à personne.", sol:["i won't tell anybody","i won't tell anyone","i will not tell anybody","i will not tell anyone"],
    exp:"will not = won't, et une seule négation → anybody." },
  { t:"ordre", mots:["going","We","to","are","a","buy","car","new"], sol:"We are going to buy a new car",
    exp:"be going to + base verbale ; l'adjectif « new » se place avant le nom." }
];

/* -------------------------------- MODAUX -------------------------------- */
window.EXERCICES["modaux"] = [
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["She cans swim.","She can swims.","She can swim.","She can to swim."], sol:2,
    exp:"Modal + base verbale, jamais de -s ni de « to »." },
  { t:"qcm", q:"« You ___ use your phone in class » (c'est interdit).", options:["don't have to","mustn't","shouldn't have to","may not to"], sol:1,
    exp:"Interdiction → mustn't." },
  { t:"qcm", q:"« It's Sunday, you ___ get up early. » (ce n'est pas obligatoire)", options:["mustn't","can't","don't have to","shouldn't"], sol:2,
    exp:"Absence d'obligation → don't have to." },
  { t:"qcm", q:"Quel modal pour donner un conseil ?", options:["must","should","might","can"], sol:1,
    exp:"should = conseil, recommandation." },
  { t:"trou", phrase:"I ___ speak Spanish when I was a child.", indice:"can, au passé", sol:["could"], fr:"Je savais parler espagnol quand j'étais enfant.",
    exp:"Capacité passée → could." },
  { t:"trou", phrase:"Sorry, I can't come. I ___ babysit my sister yesterday.", indice:"must, au passé", sol:["had to"], fr:"J'ai dû garder ma sœur hier.",
    exp:"Must n'a pas de passé : on utilise had to." },
  { t:"corr", phrase:"He must to finish his homework.", sol:["he must finish his homework"],
    exp:"Après un modal, pas de « to »." },
  { t:"corr", phrase:"Do you can help me?", sol:["can you help me"],
    exp:"Un modal est son propre auxiliaire : Can you…? sans « do »." },
  { t:"trad", fr:"Tu devrais te coucher plus tôt.", sol:["you should go to bed earlier","you should go to bed sooner"],
    exp:"should + base verbale ; earlier = plus tôt." },
  { t:"trad", fr:"Pourriez-vous répéter, s'il vous plaît ?", sol:["could you repeat, please","could you repeat please","could you say that again, please","could you say that again please"],
    exp:"Could rend la demande polie." }
];

/* --------------------------- NOMS ET QUANTITÉ --------------------------- */
window.EXERCICES["noms-quantite"] = [
  { t:"qcm", q:"Complète : « How ___ students are there in your class? »", options:["much","many","few","little"], sol:1,
    exp:"« Students » est dénombrable pluriel → how many." },
  { t:"qcm", q:"Complète : « I don't have ___ time. »", options:["many","much","a few","few"], sol:1,
    exp:"« Time » est indénombrable → much." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["He gave me some advices.","He gave me an advice.","He gave me some advice.","He gave me some advise."], sol:2,
    exp:"« Advice » est indénombrable : pas de -s, pas de « an »." },
  { t:"qcm", q:"Quel est le pluriel de « child » ?", options:["childs","childrens","children","childies"], sol:2,
    exp:"Pluriel irrégulier : child → children." },
  { t:"trou", phrase:"There are three ___ in the kitchen.", indice:"knife", sol:["knives"], fr:"Il y a trois couteaux dans la cuisine.",
    exp:"Les noms en -f / -fe font leur pluriel en -ves : knives." },
  { t:"trou", phrase:"Would you like ___ tea?", indice:"some / any", sol:["some"], fr:"Voulez-vous du thé ?",
    exp:"Question qui propose quelque chose → some." },
  { t:"corr", phrase:"The news are very good today.", sol:["the news is very good today"],
    exp:"« News » est indénombrable et prend un verbe au singulier." },
  { t:"corr", phrase:"I have too much homeworks.", sol:["i have too much homework"],
    exp:"« Homework » est indénombrable : jamais de -s." },
  { t:"trad", fr:"Il y a beaucoup de monde ici.", sol:["there are a lot of people here","there are many people here","there's a lot of people here"],
    exp:"« People » est un pluriel → there are." },
  { t:"trou", phrase:"I have ___ friends in London — only two.", indice:"few / a few", sol:["few"], fr:"J'ai peu d'amis à Londres.",
    exp:"« Few » (sans article) insiste sur le manque ; « a few » signifie « quelques »." }
];

/* ------------------------------- ARTICLES ------------------------------- */
window.EXERCICES["articles"] = [
  { t:"qcm", q:"Complète : « She is ___ honest person. »", options:["a","an","the","—"], sol:1,
    exp:"Le h de « honest » est muet : le mot commence par un son de voyelle → an." },
  { t:"qcm", q:"Complète : « He goes to ___ university in Leeds. »", options:["a","an","the","—"], sol:0,
    exp:"« University » se prononce /juː/ : son de consonne → a." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["I like the music.","I like music.","I like a music.","I like musics."], sol:1,
    exp:"Généralité + indénombrable → aucun article." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["The life is short.","A life is short.","Life is short.","Lives is short."], sol:2,
    exp:"Notion générale → article zéro." },
  { t:"trou", phrase:"My brother goes to ___ school by bus.", indice:"écris « the » ou « - » s'il ne faut aucun article", sol:["-","—","rien","no article"], fr:"Mon frère va à l'école en bus.",
    exp:"« Go to school » : on parle de la fonction, donc pas d'article." },
  { t:"trou", phrase:"Paris is ___ capital of France.", indice:"a / an / the / -", sol:["the"], fr:"Paris est la capitale de la France.",
    exp:"Chose unique et précisée par un complément → the." },
  { t:"corr", phrase:"I study the history and the English.", sol:["i study history and english"],
    exp:"Pas d'article devant les matières scolaires ni les langues." },
  { t:"corr", phrase:"The French people love the cheese.", sol:["french people love cheese","the french love cheese"],
    exp:"Généralité → pas d'article." },
  { t:"trad", fr:"J'ai acheté un livre. Le livre était très cher.", sol:["i bought a book. the book was very expensive","i bought a book the book was very expensive"],
    exp:"Première mention → a ; deuxième mention → the." },
  { t:"trad", fr:"Le lundi, j'ai cours de sport.", sol:["on mondays, i have pe","on mondays i have pe","on monday, i have pe","on mondays, i have sport","on mondays i have sport"],
    exp:"Habitude un jour donné : on Mondays, sans article." }
];

/* ------------------------------ POSSESSION ------------------------------ */
window.EXERCICES["possession"] = [
  { t:"qcm", q:"Comment traduire « le vélo de mon frère » ?", options:["the bike of my brother","my brother bike","my brother's bike","the bike's my brother"], sol:2,
    exp:"Génitif : possesseur + 's + objet possédé." },
  { t:"qcm", q:"Comment traduire « la chambre des filles » ?", options:["the girl's bedroom","the girls' bedroom","the girls's bedroom","the bedroom of girls"], sol:1,
    exp:"Pluriel déjà en -s → on ajoute seulement l'apostrophe." },
  { t:"qcm", q:"« Mary and ___ brother live in Leeds. »", options:["his","her","its","their"], sol:1,
    exp:"Le possessif s'accorde avec le possesseur : Mary → her." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["Its a nice town.","It's castle is famous.","It's a nice town and its castle is famous.","Its a nice town and it's castle is famous."], sol:2,
    exp:"it's = it is ; its = son / sa (possessif)." },
  { t:"trou", phrase:"This book isn't mine, it's ___ .", indice:"pronom possessif de « she »", sol:["hers"], fr:"Ce livre n'est pas à moi, il est à elle.",
    exp:"Pronom possessif : hers (sans nom derrière)." },
  { t:"trou", phrase:"That's the boy ___ father is a pilot.", indice:"pronom relatif", sol:["whose"], fr:"C'est le garçon dont le père est pilote.",
    exp:"whose = dont le / la, possession." },
  { t:"corr", phrase:"The bedroom of my sister is bigger than mine.", sol:["my sister's bedroom is bigger than mine"],
    exp:"Pour une personne, on utilise le génitif plutôt que « of »." },
  { t:"corr", phrase:"I did it myselves.", sol:["i did it myself"],
    exp:"myself au singulier ; ourselves / yourselves / themselves au pluriel." },
  { t:"trad", fr:"C'est le téléphone de Tom.", sol:["it's tom's phone","this is tom's phone","that's tom's phone","it is tom's phone"],
    exp:"Tom's phone : possesseur + 's." },
  { t:"trad", fr:"Nos professeurs sont sympas.", sol:["our teachers are nice","our teachers are friendly","our teachers are kind"],
    exp:"our = notre / nos (déterminant possessif, invariable)." }
];

/* ------------------------------ ADJECTIFS ------------------------------- */
window.EXERCICES["adjectifs"] = [
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["Two reds cars.","Two cars red.","Two red cars.","Two red car."], sol:2,
    exp:"L'adjectif est invariable et se place avant le nom." },
  { t:"trou", phrase:"My brother is ___ than me.", indice:"tall, comparatif", sol:["taller"], fr:"Mon frère est plus grand que moi.",
    exp:"Adjectif court → -er + than." },
  { t:"trou", phrase:"This exercise is ___ than the last one.", indice:"difficult, comparatif", sol:["more difficult"], fr:"Cet exercice est plus difficile que le précédent.",
    exp:"Adjectif long → more + adjectif + than." },
  { t:"trou", phrase:"It was the ___ day of my life.", indice:"happy, superlatif", sol:["happiest"], fr:"Ce fut le plus beau jour de ma vie.",
    exp:"Deux syllabes en -y → -iest : happiest." },
  { t:"qcm", q:"Quel est le comparatif de « good » ?", options:["gooder","more good","better","best"], sol:2,
    exp:"good → better → the best (irrégulier)." },
  { t:"qcm", q:"« The film wasn't ___ the book. »", options:["as good as","so good than","as good than","gooder than"], sol:0,
    exp:"as + adjectif + as, y compris à la forme négative." },
  { t:"corr", phrase:"He isn't enough old to drive.", sol:["he isn't old enough to drive","he is not old enough to drive"],
    exp:"« Enough » se place APRÈS l'adjectif : old enough." },
  { t:"corr", phrase:"This book is very interesting, I am very interesting in history.", sol:["this book is very interesting, i am very interested in history","this book is very interesting and i am very interested in history","this book is very interesting. i am very interested in history"],
    exp:"-ing décrit la chose, -ed décrit la personne : I am interested." },
  { t:"trad", fr:"C'est le film le plus ennuyeux que j'aie jamais vu.", sol:["it's the most boring film i have ever seen","it is the most boring film i have ever seen","it's the most boring film i've ever seen","this is the most boring film i have ever seen"],
    exp:"Superlatif d'un adjectif long → the most + adjectif." },
  { t:"ordre", mots:["is","This","expensive","too","for","me"], sol:"This is too expensive for me",
    exp:"too + adjectif = trop (pas « too much » devant un adjectif)." }
];

/* ----------------------------- PRÉPOSITIONS ----------------------------- */
window.EXERCICES["prepositions"] = [
  { t:"trou", phrase:"The film starts ___ 8 o'clock.", indice:"in / on / at", sol:["at"], fr:"Le film commence à 20 heures.",
    exp:"Heure précise → at." },
  { t:"trou", phrase:"My birthday is ___ 12 June.", indice:"in / on / at", sol:["on"], fr:"Mon anniversaire est le 12 juin.",
    exp:"Date ou jour → on." },
  { t:"trou", phrase:"It often snows ___ winter.", indice:"in / on / at", sol:["in"], fr:"Il neige souvent en hiver.",
    exp:"Saison, mois, année → in." },
  { t:"trou", phrase:"She lives ___ Manchester.", indice:"in / on / at", sol:["in"], fr:"Elle habite à Manchester.",
    exp:"Ville, pays → in." },
  { t:"qcm", q:"Complète : « I'm waiting ___ my friend. »", options:["—","for","after","to"], sol:1,
    exp:"wait FOR somebody. « I wait my friend » est une faute classique." },
  { t:"qcm", q:"Complète : « I love listening ___ music. »", options:["—","at","to","of"], sol:2,
    exp:"listen TO something." },
  { t:"qcm", q:"Complète : « She's very good ___ maths. »", options:["in","at","on","with"], sol:1,
    exp:"be good AT something." },
  { t:"corr", phrase:"I saw it in TV yesterday.", sol:["i saw it on tv yesterday"],
    exp:"Expression figée : on TV, on the radio, on the Internet." },
  { t:"corr", phrase:"I will see you the next Monday.", sol:["i will see you next monday","i'll see you next monday"],
    exp:"Pas d'article ni de préposition devant next, last, every." },
  { t:"trad", fr:"Je vais à l'école à pied tous les jours.", sol:["i walk to school every day","i go to school on foot every day"],
    exp:"« Go to school » sans article ; « à pied » = on foot ou le verbe walk." }
];

/* ------------------------------ RELATIVES ------------------------------- */
window.EXERCICES["relatives"] = [
  { t:"trou", phrase:"The girl ___ lives next door is Irish.", indice:"pronom relatif", sol:["who","that"], fr:"La fille qui habite à côté est irlandaise.",
    exp:"Personne → who (ou that)." },
  { t:"trou", phrase:"This is the film ___ won the prize.", indice:"pronom relatif", sol:["which","that"], fr:"C'est le film qui a gagné le prix.",
    exp:"Chose → which (ou that)." },
  { t:"trou", phrase:"That's the village ___ my grandparents live.", indice:"pronom relatif", sol:["where"], fr:"C'est le village où vivent mes grands-parents.",
    exp:"Lieu → where." },
  { t:"qcm", q:"Quelle phrase est correcte ?", options:["The man who he lives here is nice.","The man who lives here is nice.","The man which lives here is nice.","The man where lives here is nice."], sol:1,
    exp:"Le relatif remplace le sujet : on ne répète pas « he »." },
  { t:"qcm", q:"« I don't understand ___ you mean. »", options:["that","which","what","who"], sol:2,
    exp:"« Ce que » sans antécédent → what." },
  { t:"qcm", q:"Dans quelle phrase peut-on supprimer le relatif ?", options:["The boy who called me…","The film that won the prize…","The book that I read…","The girl who lives here…"], sol:2,
    exp:"Le relatif complément (suivi d'un sujet) peut disparaître : the book I read." },
  { t:"corr", phrase:"The book which I read it was great.", sol:["the book which i read was great","the book that i read was great","the book i read was great"],
    exp:"On ne répète pas le complément après le relatif." },
  { t:"trad", fr:"J'ai rencontré une fille qui parle cinq langues.", sol:["i met a girl who speaks five languages","i met a girl that speaks five languages"],
    exp:"Personne sujet → who + verbe conjugué au présent (speaks)." },
  { t:"trad", fr:"C'est le garçon dont la sœur est dans ma classe.", sol:["that's the boy whose sister is in my class","this is the boy whose sister is in my class","he's the boy whose sister is in my class","it's the boy whose sister is in my class"],
    exp:"whose = dont le / la." },
  { t:"ordre", mots:["is","This","the","house","where","was","I","born"], sol:"This is the house where I was born",
    exp:"where introduit une relative de lieu." }
];

/* ------------------------------ IF CLAUSES ------------------------------ */
window.EXERCICES["if-clauses"] = [
  { t:"qcm", q:"« If it ___ tomorrow, I will stay at home. »", options:["will rain","rains","rained","would rain"], sol:1,
    exp:"Type 1 : if + présent, … will." },
  { t:"qcm", q:"« If I ___ rich, I would travel around the world. »", options:["am","will be","were","would be"], sol:2,
    exp:"Type 2 : if + prétérit (were), … would." },
  { t:"qcm", q:"« If you heat ice, it ___ . »", options:["will melt","melts","melted","would melt"], sol:1,
    exp:"Type 0 : vérité générale, présent des deux côtés." },
  { t:"qcm", q:"« If I had revised, I ___ the test. »", options:["would pass","will pass","would have passed","passed"], sol:2,
    exp:"Type 3 : if + had + p.p., … would have + p.p." },
  { t:"trou", phrase:"If I ___ you, I would talk to your teacher.", indice:"be", sol:["were","was"], fr:"À ta place, je parlerais à ton professeur.",
    exp:"Expression figée : If I were you… (« was » est toléré à l'oral)." },
  { t:"trou", phrase:"If you study hard, you ___ succeed.", indice:"will / would", sol:["will","'ll"], fr:"Si tu travailles dur, tu réussiras.",
    exp:"Type 1 : la conséquence est au futur avec will." },
  { t:"corr", phrase:"If I will have time, I will help you.", sol:["if i have time, i will help you","if i have time i will help you","if i have time, i'll help you","if i have time i'll help you"],
    exp:"Jamais de will juste après if." },
  { t:"corr", phrase:"If she would know the answer, she would tell us.", sol:["if she knew the answer, she would tell us","if she knew the answer she would tell us"],
    exp:"Type 2 : if + prétérit (knew), would seulement dans l'autre partie." },
  { t:"trad", fr:"Si j'avais une voiture, j'irais à l'école en voiture.", sol:["if i had a car, i would drive to school","if i had a car i would drive to school","if i had a car, i would go to school by car","if i had a car i would go to school by car"],
    exp:"Hypothèse irréelle → type 2." },
  { t:"ordre", mots:["you","Unless","hurry","miss","you'll","the","bus"], sol:"Unless you hurry you'll miss the bus",
    exp:"unless = à moins que / si… ne pas ; il est suivi d'une phrase affirmative." }
];

/* -------------------------------- PASSIF -------------------------------- */
window.EXERCICES["passif"] = [
  { t:"qcm", q:"Mets au passif : « They make these cars in Japan. »", options:["These cars are made in Japan.","These cars are make in Japan.","These cars is made in Japan.","These cars make in Japan."], sol:0,
    exp:"Passif = BE + participe passé ; le sujet pluriel impose « are »." },
  { t:"qcm", q:"Mets au passif : « Shakespeare wrote this play. »", options:["This play was write by Shakespeare.","This play is written by Shakespeare.","This play was written by Shakespeare.","This play has written by Shakespeare."], sol:2,
    exp:"Prétérit passif : was + participe passé (written)." },
  { t:"trou", phrase:"The results ___ announced tomorrow.", indice:"will be", sol:["will be"], fr:"Les résultats seront annoncés demain.",
    exp:"Futur passif : will be + participe passé." },
  { t:"trou", phrase:"My bike ___ stolen last week.", indice:"be, prétérit", sol:["was"], fr:"Mon vélo a été volé la semaine dernière.",
    exp:"Passé passif : was + stolen. On ne précise pas l'agent (on ne le connaît pas)." },
  { t:"trou", phrase:"English ___ spoken all over the world.", indice:"be, présent", sol:["is"], fr:"L'anglais est parlé dans le monde entier.",
    exp:"Présent passif : is + spoken." },
  { t:"corr", phrase:"The window was break by the storm.", sol:["the window was broken by the storm"],
    exp:"Il faut le participe passé (3e colonne) : broken." },
  { t:"corr", phrase:"This song has wrote by my sister.", sol:["this song was written by my sister","this song has been written by my sister"],
    exp:"Passif : BE + participe passé — was written ou has been written." },
  { t:"trad", fr:"On m'a dit que le cours était annulé.", sol:["i was told that the lesson was cancelled","i was told the lesson was cancelled","i was told that the class was cancelled","i was told the class was cancelled"],
    exp:"Le « on » français se traduit souvent par un passif : I was told…" },
  { t:"trad", fr:"On parle français ici.", sol:["french is spoken here"],
    exp:"« On » + verbe → passif : French is spoken here." },
  { t:"ordre", mots:["must","It","be","tomorrow","finished"], sol:"It must be finished tomorrow",
    exp:"Modal + be + participe passé." }
];

/* -------------------------- DISCOURS INDIRECT --------------------------- */
window.EXERCICES["discours-indirect"] = [
  { t:"qcm", q:"« I am tired », he said. → He said that he ___ tired.", options:["is","was","has been","were"], sol:1,
    exp:"Présent → prétérit dans le discours indirect." },
  { t:"qcm", q:"« I will call you », she said. → She said she ___ call me.", options:["will","would","wills","had"], sol:1,
    exp:"will → would." },
  { t:"qcm", q:"« I saw him », he said. → He said he ___ him.", options:["saw","has seen","had seen","sees"], sol:2,
    exp:"Prétérit → past perfect (had + participe passé)." },
  { t:"qcm", q:"« Where do you live? » → He asked me where ___ .", options:["did I live","I lived","do I live","I did live"], sol:1,
    exp:"Question rapportée : ordre sujet + verbe, sans auxiliaire DO." },
  { t:"trou", phrase:"\"Are you ready?\" → She asked ___ I was ready.", indice:"if / that", sol:["if","whether"], fr:"Elle m'a demandé si j'étais prêt.",
    exp:"Question fermée rapportée → if ou whether." },
  { t:"trou", phrase:"\"Sit down!\" → The teacher told us ___ sit down.", indice:"préposition", sol:["to"], fr:"Le professeur nous a dit de nous asseoir.",
    exp:"Ordre rapporté : tell somebody TO + base verbale." },
  { t:"corr", phrase:"He said me that he was busy.", sol:["he told me that he was busy","he said that he was busy","he said to me that he was busy","he told me he was busy"],
    exp:"say ne se construit pas avec un complément direct de personne : tell me / say to me." },
  { t:"corr", phrase:"She asked me where did I go.", sol:["she asked me where i went","she asked me where i had gone"],
    exp:"Pas d'inversion ni de DO dans une question rapportée." },
  { t:"trad", fr:"Il a dit qu'il viendrait demain.", sol:["he said he would come the next day","he said that he would come the next day","he said he would come tomorrow","he said that he would come tomorrow"],
    exp:"will → would ; tomorrow devient souvent « the next day »." },
  { t:"trad", fr:"Elle m'a dit de ne pas être en retard.", sol:["she told me not to be late"],
    exp:"Ordre négatif rapporté : told me NOT TO + base verbale." }
];

/* ------------------------ CONSTRUCTIONS VERBALES ------------------------ */
window.EXERCICES["constructions-verbales"] = [
  { t:"qcm", q:"« I enjoy ___ books. »", options:["to read","read","reading","readed"], sol:2,
    exp:"enjoy est suivi de V-ing." },
  { t:"qcm", q:"« She decided ___ medicine. »", options:["studying","to study","study","studies"], sol:1,
    exp:"decide est suivi de to + base verbale." },
  { t:"qcm", q:"« My parents make me ___ my room. »", options:["to tidy","tidying","tidy","tidied"], sol:2,
    exp:"make + quelqu'un + base verbale, sans « to »." },
  { t:"qcm", q:"Comment traduire « Je veux que tu viennes » ?", options:["I want that you come.","I want you come.","I want you to come.","I want that you to come."], sol:2,
    exp:"want + complément + to + base verbale. « That » est impossible ici." },
  { t:"trou", phrase:"I'm interested in ___ Japanese.", indice:"learn", sol:["learning"], fr:"Je suis intéressé par l'apprentissage du japonais.",
    exp:"Après une préposition (in), toujours V-ing." },
  { t:"trou", phrase:"She left without ___ goodbye.", indice:"say", sol:["saying"], fr:"Elle est partie sans dire au revoir.",
    exp:"without est une préposition → V-ing." },
  { t:"corr", phrase:"They let me to go out on Saturdays.", sol:["they let me go out on saturdays"],
    exp:"let + quelqu'un + base verbale, sans « to »." },
  { t:"corr", phrase:"I look forward to see you.", sol:["i look forward to seeing you"],
    exp:"Ici « to » est une préposition → V-ing : look forward to seeing." },
  { t:"trad", fr:"Il a arrêté de fumer l'année dernière.", sol:["he stopped smoking last year"],
    exp:"stop + V-ing = arrêter de. (stop to smoke = s'arrêter pour fumer.)" },
  { t:"trad", fr:"Mes parents ne veulent pas que je sorte le soir.", sol:["my parents don't want me to go out in the evening","my parents don't want me to go out at night","my parents do not want me to go out in the evening"],
    exp:"want somebody to do something, même à la forme négative." }
];

/* ------------------------------ CONNECTEURS ----------------------------- */
window.EXERCICES["mots-liens"] = [
  { t:"qcm", q:"« ___ it was raining, we went out. »", options:["Despite","Because","Although","Moreover"], sol:2,
    exp:"although + sujet + verbe = bien que." },
  { t:"qcm", q:"« We stayed at home ___ the rain. »", options:["because","although","because of","however"], sol:2,
    exp:"because of + nom ; because + sujet + verbe." },
  { t:"qcm", q:"Que signifie « actually » ?", options:["actuellement","en fait","finalement","réellement en ce moment"], sol:1,
    exp:"actually = en fait. « Actuellement » se dit currently / at the moment." },
  { t:"qcm", q:"Quel connecteur exprime une opposition ?", options:["moreover","therefore","however","for instance"], sol:2,
    exp:"however = cependant." },
  { t:"trou", phrase:"It was late, ___ we decided to go home.", indice:"connecteur de conséquence", sol:["so"], fr:"Il était tard, alors nous avons décidé de rentrer.",
    exp:"so = donc, alors (conséquence)." },
  { t:"trou", phrase:"Some sports, ___ as rugby, can be dangerous.", indice:"such / like", sol:["such"], fr:"Certains sports, comme le rugby, peuvent être dangereux.",
    exp:"such as = comme, par exemple." },
  { t:"corr", phrase:"Despite it was raining, we played football.", sol:["despite the rain, we played football","although it was raining, we played football","although it was raining we played football","despite the rain we played football"],
    exp:"despite + nom ou V-ing ; although + sujet + verbe." },
  { t:"corr", phrase:"I am tired because of I worked all night.", sol:["i am tired because i worked all night","i'm tired because i worked all night"],
    exp:"because of est suivi d'un nom, pas d'une proposition." },
  { t:"trad", fr:"De plus, c'est moins cher.", sol:["moreover, it is cheaper","moreover it is cheaper","moreover, it's cheaper","moreover it's cheaper","besides, it is cheaper","in addition, it is cheaper"],
    exp:"moreover / besides / in addition = de plus." },
  { t:"trad", fr:"À mon avis, les élèves devraient faire plus de sport.", sol:["in my opinion, students should do more sport","in my opinion students should do more sport","in my opinion, students should do more sports","in my opinion students should do more sports"],
    exp:"In my opinion + sujet + should + base verbale." }
];

/* -------------------------- ERREURS TYPIQUES ---------------------------- */
window.EXERCICES["erreurs-francophones"] = [
  { t:"corr", phrase:"I have 16 years old.", sol:["i am 16 years old","i am 16","i'm 16 years old","i'm 16"],
    exp:"L'âge s'exprime avec BE." },
  { t:"corr", phrase:"I am agree with this idea.", sol:["i agree with this idea"],
    exp:"agree est un verbe." },
  { t:"corr", phrase:"He don't want to come.", sol:["he doesn't want to come","he does not want to come"],
    exp:"3e personne du singulier → doesn't." },
  { t:"corr", phrase:"The people is very friendly here.", sol:["people are very friendly here","the people are very friendly here"],
    exp:"people est un pluriel → are." },
  { t:"corr", phrase:"I want that you help me.", sol:["i want you to help me"],
    exp:"want somebody to do something." },
  { t:"corr", phrase:"She explained me the rule.", sol:["she explained the rule to me"],
    exp:"explain + chose + to + personne." },
  { t:"corr", phrase:"I have seen this film last week.", sol:["i saw this film last week","i saw that film last week"],
    exp:"« Last week » impose le prétérit." },
  { t:"qcm", q:"Que veut dire « library » ?", options:["une librairie","une bibliothèque","une liberté","un libraire"], sol:1,
    exp:"library = bibliothèque ; librairie = bookshop." },
  { t:"qcm", q:"Que veut dire « to attend a meeting » ?", options:["attendre une réunion","annuler une réunion","assister à une réunion","organiser une réunion"], sol:2,
    exp:"attend = assister à ; attendre = wait for." },
  { t:"qcm", q:"Comment dire « J'ai réussi mon examen » ?", options:["I passed my exam.","I succeeded my exam.","I took my exam.","I won my exam."], sol:0,
    exp:"pass an exam = réussir ; take an exam = passer un examen." }
];

/* ----------------------------- MÉTHODE ---------------------------------- */
window.EXERCICES["methode-expression"] = [
  { t:"qcm", q:"Tu n'as pas compris ce que dit le professeur. Que dis-tu ?", options:["Repeat, please!","Sorry, could you repeat, please?","I don't understand nothing.","What you said?"], sol:1,
    exp:"« Could you… please? » est la formulation polie attendue." },
  { t:"qcm", q:"Comment demander la traduction d'un mot ?", options:["How do you say « ordinateur » in English?","How do you tell « ordinateur »?","What is « ordinateur » in the English?","How can I say « ordinateur » on English?"], sol:0,
    exp:"How do you say … in English? (préposition « in »)." },
  { t:"qcm", q:"Quelle phrase introduit un document ?", options:["This document speaks about…","This document deals with…","This document is talking of…","This document says on…"], sol:1,
    exp:"deal with = traiter de. On peut aussi dire « It focuses on… »." },
  { t:"qcm", q:"Quelle expression sert à conclure ?", options:["First of all","For instance","All in all","On the one hand"], sol:2,
    exp:"All in all / To sum up = en conclusion." },
  { t:"trou", phrase:"In the ___ , we can see two children playing.", indice:"premier plan", sol:["foreground"], fr:"Au premier plan, on voit deux enfants qui jouent.",
    exp:"foreground = premier plan ; background = arrière-plan." },
  { t:"trou", phrase:"I don't agree. I see your ___ , but I think it's more complex.", indice:"nom", sol:["point"], fr:"Je vois ce que tu veux dire, mais…",
    exp:"« I see your point, but… » permet de nuancer poliment." },
  { t:"corr", phrase:"I am not agree with this opinion.", sol:["i don't agree with this opinion","i do not agree with this opinion","i disagree with this opinion"],
    exp:"agree est un verbe : négation avec don't." },
  { t:"corr", phrase:"In my opinion, I think that is a good idea.", sol:["in my opinion, it is a good idea","in my opinion it is a good idea","i think it is a good idea","in my opinion, it's a good idea","i think it's a good idea"],
    exp:"« In my opinion » et « I think » font double emploi : on n'en garde qu'un." },
  { t:"trad", fr:"Par exemple, beaucoup d'adolescents passent trop de temps sur leur téléphone.", sol:["for example, many teenagers spend too much time on their phones","for example many teenagers spend too much time on their phones","for instance, many teenagers spend too much time on their phones","for instance many teenagers spend too much time on their phones"],
    exp:"spend time ON something ; « teenagers » au pluriel → their phones." },
  { t:"trad", fr:"Tout compte fait, je pense que c'est une bonne idée.", sol:["all in all, i think it is a good idea","all in all i think it is a good idea","all in all, i think it's a good idea","all in all i think it's a good idea"],
    exp:"All in all = tout compte fait, en fin de compte." }
];
