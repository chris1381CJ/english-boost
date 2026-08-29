/* ==========================================================================
   English Boost — Contenu des cours de grammaire
   Chaque leçon : explications en français, tableaux, exemples et pièges.
   ========================================================================== */

window.FAMILLES = [
  { id: "fondations", titre: "1. Les fondations", emoji: "🧱",
    desc: "Les briques de base sans lesquelles rien ne tient : BE, HAVE, le présent, les questions et la négation." },
  { id: "passe", titre: "2. Parler du passé", emoji: "⏪",
    desc: "Le prétérit, le present perfect et la différence entre les deux — la difficulté n°1 des élèves français." },
  { id: "futur", titre: "3. Le futur et les modaux", emoji: "🔮",
    desc: "Will, be going to, can, must, should… : exprimer un projet, une obligation, un conseil, une possibilité." },
  { id: "nom", titre: "4. Le groupe nominal", emoji: "🧩",
    desc: "Noms, articles, quantité, possession, adjectifs, prépositions : tout ce qui gravite autour du nom." },
  { id: "phrase", titre: "5. Construire des phrases", emoji: "🔗",
    desc: "Relatives, phrases avec IF, passif, discours indirect, constructions verbales et connecteurs logiques." },
  { id: "methode", titre: "6. Méthode et pièges", emoji: "🎯",
    desc: "Les erreurs typiques des francophones, les faux-amis et la méthode pour s'exprimer au lycée." }
];

window.LECONS = [];

/* ========================================================================== */
/* FAMILLE 1 — LES FONDATIONS                                                 */
/* ========================================================================== */

window.LECONS.push({
  id: "be-have",
  famille: "fondations",
  titre: "BE et HAVE : les deux verbes indispensables",
  sousTitre: "Les verbes que tu utilises dans presque chaque phrase",
  resume: "Conjuguer BE et HAVE au présent et au passé, et connaître les expressions où le français dit « avoir » alors que l'anglais dit « être ».",
  objectifs: [
    "Conjuguer BE et HAVE sans hésiter, y compris à la forme négative et interrogative",
    "Utiliser les contractions comme un anglophone",
    "Éviter le piège n°1 : « I have 15 years »"
  ],
  sections: [
    { type: "regle", titre: "BE (être) au présent",
      html: `<p>BE est le seul verbe anglais qui a <strong>trois formes différentes</strong> au présent. Il faut le connaître par cœur, comme une table de multiplication.</p>` },
    { type: "tableau", titre: "BE au présent : les trois formes",
      entetes: ["Affirmatif", "Contraction", "Négatif", "Interrogatif"],
      lignes: [
        ["I am", "I'm", "I'm not", "Am I ?"],
        ["You are", "You're", "You aren't", "Are you ?"],
        ["He / She / It is", "He's", "He isn't", "Is he ?"],
        ["We are", "We're", "We aren't", "Are we ?"],
        ["They are", "They're", "They aren't", "Are they ?"]
      ] },
    { type: "info", titre: "Dans une question, on inverse",
      html: `<p>Avec BE, pas besoin d'auxiliaire supplémentaire : on met simplement le verbe <strong>devant</strong> le sujet.<br>
      <span class="en">You are ready.</span> → <span class="en">Are you ready?</span><br>
      Et surtout pas <span class="bad">Do you are ready?</span></p>` },
    { type: "regle", titre: "BE au prétérit (passé) : was / were",
      html: `<p>Deux formes seulement :</p>
      <ul>
        <li><strong>was</strong> avec <em>I, he, she, it</em> → <span class="en">I was tired.</span></li>
        <li><strong>were</strong> avec <em>you, we, they</em> → <span class="en">They were late.</span></li>
      </ul>
      <p>Négation : <span class="en">wasn't / weren't</span>. Question : <span class="en">Was he at home?</span></p>` },
    { type: "piege", titre: "Le piège n°1 : être ≠ avoir",
      html: `<p>Beaucoup d'expressions se disent avec <strong>avoir</strong> en français mais avec <strong>BE</strong> en anglais. C'est l'erreur la plus fréquente au collège, et elle coûte des points au lycée.</p>` },
    { type: "tableau", titre: "Français « avoir » → anglais « be »",
      entetes: ["Français", "❌ Faux", "✅ Correct"],
      lignes: [
        ["J'ai 15 ans", "I have 15 years", "I am 15 (years old)"],
        ["J'ai faim / soif", "I have hungry", "I am hungry / thirsty"],
        ["J'ai froid / chaud", "I have cold", "I am cold / hot"],
        ["J'ai peur", "I have fear", "I am afraid / I am scared"],
        ["J'ai raison / tort", "I have reason", "I am right / I am wrong"],
        ["Je suis d'accord", "I am agree", "I agree"],
        ["Il fait froid", "It makes cold", "It is cold"]
      ] },
    { type: "regle", titre: "HAVE et HAVE GOT (avoir, posséder)",
      html: `<p>Pour dire ce que l'on possède, deux constructions sont possibles et équivalentes :</p>
      <ul>
        <li><strong>have got</strong> (très courant à l'oral, surtout en anglais britannique) : <span class="en">I've got a bike.</span></li>
        <li><strong>have</strong> tout seul (plus neutre, obligatoire à l'écrit formel et en anglais américain) : <span class="en">I have a bike.</span></li>
      </ul>
      <p>Attention : la négation et la question <strong>ne se construisent pas pareil</strong> selon la forme choisie.</p>` },
    { type: "tableau", titre: "HAVE GOT vs HAVE : ne pas mélanger",
      entetes: ["", "HAVE GOT", "HAVE (avec DO)"],
      lignes: [
        ["Affirmatif", "She has got a dog.", "She has a dog."],
        ["Négatif", "She hasn't got a dog.", "She doesn't have a dog."],
        ["Question", "Has she got a dog?", "Does she have a dog?"],
        ["Au passé", "— (on n'utilise pas « had got »)", "She had a dog. / She didn't have a dog."]
      ] },
    { type: "regle", titre: "There is / There are (il y a)",
      html: `<p>« Il y a » ne se traduit jamais par <span class="bad">it has</span>.</p>
      <ul>
        <li><strong>There is</strong> + singulier ou indénombrable : <span class="en">There is a problem.</span></li>
        <li><strong>There are</strong> + pluriel : <span class="en">There are thirty students in my class.</span></li>
        <li>Au passé : <strong>There was / There were</strong>.</li>
      </ul>` },
    { type: "exemples", titre: "À lire à voix haute",
      items: [
        { en: "I'm 15 and my sister is 12.", fr: "J'ai 15 ans et ma sœur en a 12.", note: "âge = BE" },
        { en: "We aren't ready yet.", fr: "Nous ne sommes pas encore prêts." },
        { en: "Have you got a pen? — No, I haven't.", fr: "Tu as un stylo ? — Non." },
        { en: "There were too many people at the concert.", fr: "Il y avait trop de monde au concert." }
      ] }
  ],
  aRetenir: [
    "BE au présent : am / is / are ; au passé : was / were.",
    "Âge, faim, froid, peur, raison → BE en anglais, pas HAVE.",
    "« Je suis d'accord » = I agree (sans BE !).",
    "HAVE GOT → hasn't got / Has he got… ? — HAVE seul → doesn't have / Does he have… ?",
    "Il y a = there is / there are."
  ]
});

window.LECONS.push({
  id: "present-simple",
  famille: "fondations",
  titre: "Le présent simple",
  sousTitre: "Habitudes, goûts et vérités générales",
  resume: "Le temps de ce qui est vrai en général : ce que tu fais d'habitude, ce que tu aimes, ce qui est toujours vrai. Le tout est de ne pas oublier le fameux -s.",
  objectifs: [
    "Ajouter correctement le -s à la 3e personne du singulier",
    "Construire la négation et la question avec DO / DOES",
    "Placer les adverbes de fréquence au bon endroit"
  ],
  sections: [
    { type: "regle", titre: "Quand l'utiliser ?",
      html: `<p>On emploie le présent simple pour :</p>
      <ul>
        <li>une <strong>habitude</strong> : <span class="en">I play football every Saturday.</span></li>
        <li>une <strong>vérité générale</strong> : <span class="en">Water boils at 100 degrees.</span></li>
        <li>un <strong>goût, une opinion, un état</strong> : <span class="en">She loves science fiction.</span></li>
        <li>un <strong>programme fixe</strong> (horaires) : <span class="en">The train leaves at 6.15.</span></li>
      </ul>
      <p>Mots qui l'accompagnent souvent : <em>every day, usually, often, never, on Mondays, twice a week</em>.</p>` },
    { type: "tableau", titre: "La conjugaison complète (exemple : to work)",
      entetes: ["", "Affirmatif", "Négatif", "Interrogatif"],
      lignes: [
        ["I / you / we / they", "I work", "I don't work", "Do you work?"],
        ["he / she / it", "He works", "He doesn't work", "Does he work?"]
      ] },
    { type: "piege", titre: "Le -s ne se met qu'une seule fois",
      html: `<p>Dès qu'il y a un auxiliaire (<em>does</em>), le <strong>-s disparaît</strong> du verbe : le -s est déjà « porté » par l'auxiliaire.</p>
      <ul>
        <li><span class="bad">He doesn't works</span> → <span class="good">He doesn't work.</span></li>
        <li><span class="bad">Does she likes maths?</span> → <span class="good">Does she like maths?</span></li>
        <li><span class="bad">He don't care.</span> → <span class="good">He doesn't care.</span></li>
      </ul>` },
    { type: "regle", titre: "Orthographe du -s à la 3e personne",
      html: `<p>La règle est la même que pour le pluriel des noms.</p>` },
    { type: "tableau", titre: "Comment écrire le -s",
      entetes: ["Cas", "Règle", "Exemples"],
      lignes: [
        ["Cas général", "+ s", "read → reads, live → lives"],
        ["Verbe en -ch, -sh, -s, -x, -z, -o", "+ es", "watch → watches, go → goes, do → does, miss → misses"],
        ["Consonne + y", "y → ies", "study → studies, fly → flies"],
        ["Voyelle + y", "+ s (le y reste)", "play → plays, enjoy → enjoys"],
        ["HAVE (irrégulier)", "have → has", "She has a brother."]
      ] },
    { type: "regle", titre: "Les adverbes de fréquence",
      html: `<p>always (toujours) &gt; usually (d'habitude) &gt; often (souvent) &gt; sometimes (parfois) &gt; rarely / seldom (rarement) &gt; never (jamais).</p>
      <p><strong>Place :</strong> juste <strong>avant</strong> le verbe… mais <strong>après</strong> BE.</p>
      <ul>
        <li><span class="en">I <strong>often</strong> go to the cinema.</span> (avant le verbe)</li>
        <li><span class="en">He is <strong>always</strong> late.</span> (après BE)</li>
        <li><span class="bad">I go often to the cinema.</span> ❌</li>
      </ul>
      <p><strong>Never</strong> est déjà négatif : on ne met pas <em>don't</em> avec. <span class="bad">I don't never smoke</span> → <span class="good">I never smoke.</span></p>` },
    { type: "exemples", titre: "Exemples types",
      items: [
        { en: "My brother works in a bakery.", fr: "Mon frère travaille dans une boulangerie.", note: "3e pers. sing. → works" },
        { en: "We don't have PE on Fridays.", fr: "Nous n'avons pas EPS le vendredi." },
        { en: "Does your mother speak English?", fr: "Est-ce que ta mère parle anglais ?", note: "Does + base verbale" },
        { en: "She never watches TV during the week.", fr: "Elle ne regarde jamais la télé en semaine." }
      ] }
  ],
  aRetenir: [
    "Présent simple = habitude, vérité générale, goût.",
    "-s uniquement à he / she / it.",
    "Négation : don't / doesn't + base verbale (sans -s).",
    "Question : Do / Does + sujet + base verbale.",
    "Adverbe de fréquence : avant le verbe, après BE."
  ]
});

window.LECONS.push({
  id: "present-continu",
  famille: "fondations",
  titre: "Le présent continu (BE + V-ing)",
  sousTitre: "Ce qui est en train de se passer",
  resume: "Le temps de l'action en cours, du changement et des projets déjà organisés. Sa marque de fabrique : BE + verbe en -ing.",
  objectifs: [
    "Former le présent continu sans oublier l'auxiliaire BE",
    "Écrire correctement les formes en -ing",
    "Repérer les verbes qui refusent le -ing"
  ],
  sections: [
    { type: "regle", titre: "Formation : BE + verbe-ING",
      html: `<p>On conjugue <strong>BE</strong> au présent, puis on ajoute le verbe en <strong>-ing</strong>.</p>
      <ul>
        <li>Affirmatif : <span class="en">I am working. / She is working.</span></li>
        <li>Négatif : <span class="en">They aren't working.</span></li>
        <li>Question : <span class="en">Are you working?</span></li>
      </ul>
      <p class="bad">Ne jamais oublier BE : « I working » n'existe pas.</p>` },
    { type: "regle", titre: "Quand l'utiliser ?",
      html: `<ul>
        <li><strong>Action en cours</strong> au moment où l'on parle : <span class="en">Be quiet, the baby is sleeping.</span></li>
        <li><strong>Période actuelle</strong>, même si l'action n'est pas en cours à la seconde près : <span class="en">I'm reading a great book at the moment.</span></li>
        <li><strong>Changement / évolution</strong> : <span class="en">The planet is getting warmer.</span></li>
        <li><strong>Projet déjà organisé</strong> (futur proche planifié) : <span class="en">We're moving to Lyon in July.</span></li>
        <li>Avec <em>always</em>, pour exprimer l'agacement : <span class="en">He's always losing his keys!</span></li>
      </ul>
      <p>Mots repères : <em>now, right now, at the moment, today, this week, look!, listen!</em></p>` },
    { type: "tableau", titre: "Orthographe des formes en -ing",
      entetes: ["Cas", "Règle", "Exemples"],
      lignes: [
        ["Cas général", "+ ing", "play → playing, study → studying"],
        ["Verbe terminé par -e muet", "on enlève le e", "make → making, write → writing, come → coming"],
        ["1 syllabe : consonne-voyelle-consonne", "on double la consonne finale", "run → running, swim → swimming, get → getting"],
        ["Verbe terminé par -ie", "ie → y", "lie → lying, die → dying"],
        ["Verbe terminé par -ee", "on ne change rien", "see → seeing, agree → agreeing"]
      ] },
    { type: "piege", titre: "Les verbes d'état ne se mettent pas au -ing",
      html: `<p>Certains verbes décrivent un <strong>état</strong> (ce qu'on pense, ressent, possède), pas une action que l'on « fait ». Ils restent au présent simple.</p>
      <p><em>know, understand, want, need, like, love, hate, prefer, believe, remember, forget, seem, belong, own, mean, cost, hear, see</em></p>
      <ul>
        <li><span class="bad">I am knowing the answer.</span> → <span class="good">I know the answer.</span></li>
        <li><span class="bad">She is wanting a new phone.</span> → <span class="good">She wants a new phone.</span></li>
      </ul>
      <p>Exception utile : <span class="en">I'm thinking about my future</span> (réfléchir = action) mais <span class="en">I think you're right</span> (avoir un avis = état).</p>` },
    { type: "exemples", titre: "Exemples types",
      items: [
        { en: "Look! It's raining again.", fr: "Regarde ! Il pleut encore." },
        { en: "I'm not doing anything special this weekend.", fr: "Je ne fais rien de spécial ce week-end." },
        { en: "What are you doing? — I'm revising for my English test.", fr: "Qu'est-ce que tu fais ? — Je révise pour mon contrôle d'anglais." },
        { en: "Prices are rising very fast.", fr: "Les prix augmentent très vite.", note: "évolution" }
      ] }
  ],
  aRetenir: [
    "Présent continu = BE (am/is/are) + verbe-ING. Jamais sans BE.",
    "Il exprime une action en cours, un changement ou un projet organisé.",
    "make → making, run → running, lie → lying.",
    "Les verbes d'état (know, want, like, understand…) restent au présent simple."
  ]
});

window.LECONS.push({
  id: "simple-vs-continu",
  famille: "fondations",
  titre: "Présent simple ou présent continu ?",
  sousTitre: "Choisir le bon temps à coup sûr",
  resume: "Une méthode simple pour trancher entre « I play » et « I am playing », avec les mots repères qui font pencher la balance.",
  objectifs: [
    "Opposer habitude et action en cours",
    "Repérer les marqueurs de temps qui imposent un temps",
    "Comprendre les verbes qui changent de sens"
  ],
  sections: [
    { type: "regle", titre: "La question à se poser",
      html: `<p><strong>« Est-ce vrai en général, ou est-ce en train de se passer ? »</strong></p>
      <ul>
        <li>En général, d'habitude, toujours → <strong>présent simple</strong></li>
        <li>Maintenant, en ce moment, ces temps-ci → <strong>présent continu</strong></li>
      </ul>` },
    { type: "tableau", titre: "Comparaison directe",
      entetes: ["Présent simple", "Présent continu"],
      lignes: [
        ["I play tennis on Sundays. <em>(habitude)</em>", "I'm playing tennis right now. <em>(en ce moment)</em>"],
        ["She works in a hospital. <em>(métier)</em>", "She's working late tonight. <em>(exception ponctuelle)</em>"],
        ["It rains a lot in Brittany. <em>(généralité)</em>", "Look, it's raining! <em>(là, maintenant)</em>"],
        ["He is lazy. <em>(caractère)</em>", "He is being lazy today. <em>(comportement passager)</em>"]
      ] },
    { type: "tableau", titre: "Les mots repères",
      entetes: ["→ Présent simple", "→ Présent continu"],
      lignes: [
        ["every day / week / year", "now, right now"],
        ["usually, often, always, never, sometimes", "at the moment, currently"],
        ["on Mondays, twice a week", "today, this week, these days"],
        ["in general, as a rule", "Look! Listen! Be quiet!"]
      ] },
    { type: "astuce", titre: "Astuce de traduction",
      html: `<p>Le français « <strong>être en train de</strong> » se traduit toujours par un présent continu.<br>
      <em>Je suis en train de réviser</em> → <span class="en">I'm revising.</span></p>
      <p>Et attention : le français utilise le présent pour tout. Si ta phrase française pourrait se dire avec « en train de », choisis le continu.</p>` },
    { type: "exemples", titre: "Trouve la différence",
      items: [
        { en: "Do you speak Spanish? / Are you speaking Spanish?", fr: "Parles-tu espagnol (en général) ? / Es-tu en train de parler espagnol (là) ?" },
        { en: "What do you do? / What are you doing?", fr: "Quel est ton métier ? / Que fais-tu (maintenant) ?", note: "Deux questions très différentes !" }
      ] }
  ],
  aRetenir: [
    "Habitude / vérité → présent simple. Action en cours / temporaire → présent continu.",
    "« Être en train de » = présent continu obligatoire.",
    "What do you do? = quel est ton métier ? ≠ What are you doing? = que fais-tu là ?"
  ]
});

window.LECONS.push({
  id: "questions",
  famille: "fondations",
  titre: "Poser une question",
  sousTitre: "L'ordre des mots, les mots interrogatifs et les tags",
  resume: "En anglais, une question a un ordre de mots strict. Une fois le schéma mémorisé, toutes les questions se construisent pareil.",
  objectifs: [
    "Appliquer le schéma QASV",
    "Utiliser les mots interrogatifs (wh- words)",
    "Faire la différence entre question sur le sujet et sur le complément"
  ],
  sections: [
    { type: "regle", titre: "Le schéma à mémoriser : Q-A-S-V",
      html: `<p><strong>Q</strong>uestion word + <strong>A</strong>uxiliaire + <strong>S</strong>ujet + <strong>V</strong>erbe (+ le reste)</p>
      <ul>
        <li><span class="en">Where <strong>do</strong> you live?</span> → Q = where, A = do, S = you, V = live</li>
        <li><span class="en">What <strong>is</strong> she doing?</span></li>
        <li><span class="en">Why <strong>didn't</strong> you come?</span></li>
      </ul>
      <p>Quel auxiliaire choisir ? Celui qui est déjà dans la phrase affirmative (be, have, will, can…). S'il n'y en a pas, on utilise <strong>DO / DOES / DID</strong>.</p>` },
    { type: "tableau", titre: "Les mots interrogatifs",
      entetes: ["Mot", "Sens", "Exemple"],
      lignes: [
        ["What", "Quoi / Quel", "What is your favourite subject?"],
        ["Who", "Qui", "Who is your best friend?"],
        ["Where", "Où", "Where do you live?"],
        ["When", "Quand", "When does the film start?"],
        ["Why", "Pourquoi", "Why are you late?"],
        ["How", "Comment", "How do you go to school?"],
        ["Which", "Lequel (choix limité)", "Which colour do you prefer, blue or red?"],
        ["Whose", "À qui (possession)", "Whose bag is this?"],
        ["How much / How many", "Combien (indénombrable / dénombrable)", "How many brothers have you got?"],
        ["How long / often / old", "Combien de temps / à quelle fréquence / quel âge", "How long does it take?"]
      ] },
    { type: "piege", titre: "Question sur le sujet : pas de DO !",
      html: `<p>Quand le mot interrogatif <strong>est lui-même le sujet</strong> (who, what, which + nom), on ne met pas d'auxiliaire et l'ordre ne change pas.</p>
      <ul>
        <li><span class="good">Who broke the window?</span> (Qui a cassé la vitre ?) — et non <span class="bad">Who did break…</span></li>
        <li><span class="good">What happened?</span> — et non <span class="bad">What did happen?</span></li>
      </ul>
      <p>Comparaison : <span class="en">Who <strong>called</strong> you?</span> (qui = sujet) vs <span class="en">Who <strong>did</strong> you call?</span> (qui = complément).</p>` },
    { type: "regle", titre: "Les questions fermées (yes / no) et les réponses courtes",
      html: `<p>Sans mot interrogatif, on commence directement par l'auxiliaire. On répond avec l'auxiliaire, jamais par un simple « yes ».</p>
      <ul>
        <li><span class="en">Do you like maths? — Yes, I do. / No, I don't.</span></li>
        <li><span class="en">Is she coming? — Yes, she is. / No, she isn't.</span></li>
        <li><span class="en">Can you swim? — Yes, I can.</span></li>
      </ul>` },
    { type: "regle", titre: "Les question tags (n'est-ce pas ?)",
      html: `<p>Petite question rajoutée à la fin. Règle : <strong>phrase affirmative → tag négatif</strong>, et inversement. On reprend l'auxiliaire et on pronominalise le sujet.</p>
      <ul>
        <li><span class="en">You're French, aren't you?</span></li>
        <li><span class="en">She doesn't like fish, does she?</span></li>
        <li><span class="en">They went home, didn't they?</span></li>
      </ul>` },
    { type: "astuce", titre: "Question indirecte : on remet l'ordre normal",
      html: `<p>Après une introduction du type <em>Do you know…, Could you tell me…, I wonder…</em>, on repasse à l'ordre <strong>sujet + verbe</strong>.</p>
      <ul>
        <li><span class="good">Do you know where the station is?</span></li>
        <li><span class="bad">Do you know where is the station?</span> ❌</li>
      </ul>` }
  ],
  aRetenir: [
    "Ordre : mot interrogatif + auxiliaire + sujet + verbe.",
    "Pas d'auxiliaire dans la phrase ? On utilise do / does / did.",
    "Question sur le sujet (Who came?) → pas de DO.",
    "Réponse courte : Yes, I do. / No, she isn't.",
    "Question indirecte → ordre sujet + verbe (where the station is)."
  ]
});

window.LECONS.push({
  id: "negation",
  famille: "fondations",
  titre: "La négation",
  sousTitre: "Not, don't, never, no… sans se tromper",
  resume: "Une seule négation par phrase en anglais, et toujours accrochée à un auxiliaire. C'est mécanique.",
  objectifs: [
    "Construire la négation à tous les temps de base",
    "Distinguer not, no et never",
    "Éviter la double négation"
  ],
  sections: [
    { type: "regle", titre: "La règle mécanique",
      html: `<p>La négation se forme toujours ainsi : <strong>auxiliaire + not</strong>. S'il n'y a pas d'auxiliaire dans la phrase, on fait appel à <strong>DO / DOES / DID</strong>, et le verbe repasse à la <strong>base verbale</strong>.</p>` },
    { type: "tableau", titre: "La négation à tous les temps",
      entetes: ["Temps", "Affirmatif", "Négatif"],
      lignes: [
        ["Présent simple", "I like it.", "I don't like it."],
        ["Présent simple (3e pers.)", "He likes it.", "He doesn't like it."],
        ["Présent continu", "She is coming.", "She isn't coming."],
        ["Prétérit", "They went out.", "They didn't go out."],
        ["Present perfect", "I have finished.", "I haven't finished."],
        ["Futur", "We will win.", "We won't win."],
        ["Modaux", "You can stay.", "You can't stay."]
      ] },
    { type: "piege", titre: "Une seule négation par phrase",
      html: `<p>Le français en cumule deux (« ne… jamais », « ne… rien »), pas l'anglais.</p>
      <ul>
        <li><span class="bad">I don't know nothing.</span> → <span class="good">I don't know anything.</span> ou <span class="good">I know nothing.</span></li>
        <li><span class="bad">He didn't see nobody.</span> → <span class="good">He didn't see anybody.</span></li>
        <li><span class="bad">I don't never go there.</span> → <span class="good">I never go there.</span></li>
      </ul>` },
    { type: "tableau", titre: "not, no ou never ?",
      entetes: ["Mot", "S'emploie avec", "Exemple"],
      lignes: [
        ["not", "un auxiliaire (verbe)", "I do not / don't understand."],
        ["no", "directement un nom", "There is no milk. / I have no money."],
        ["never", "seul, avant le verbe (déjà négatif)", "She never lies."],
        ["nobody / nothing / nowhere", "seuls, sans autre négation", "Nobody came."]
      ] },
    { type: "astuce", titre: "Some / any dans les négations",
      html: `<p>À la forme négative et interrogative, <em>some</em> devient <em>any</em> :</p>
      <ul>
        <li><span class="en">I have some money.</span> → <span class="en">I don't have any money.</span></li>
        <li><span class="en">Is there any bread left?</span></li>
      </ul>` }
  ],
  aRetenir: [
    "Négation = auxiliaire + not. Pas d'auxiliaire → do / does / did + base verbale.",
    "Une seule négation par phrase : don't … anything (jamais nothing).",
    "no + nom, not + verbe, never seul."
  ]
});

/* ========================================================================== */
/* FAMILLE 2 — PARLER DU PASSÉ                                                */
/* ========================================================================== */

window.LECONS.push({
  id: "preterit",
  famille: "passe",
  titre: "Le prétérit simple",
  sousTitre: "Le temps du récit et du passé daté",
  resume: "Le temps de base pour raconter ce qui s'est passé. Verbes réguliers en -ed, verbes irréguliers à apprendre, et un auxiliaire DID pour la négation et la question.",
  objectifs: [
    "Former le prétérit des verbes réguliers et irréguliers",
    "Ne plus écrire « I didn't went »",
    "Reconnaître les marqueurs du passé"
  ],
  sections: [
    { type: "regle", titre: "Quand l'utiliser ?",
      html: `<p>Le prétérit s'emploie pour une action <strong>terminée</strong>, située à un <strong>moment précis du passé</strong>, coupée du présent. C'est le temps du récit.</p>
      <p>Marqueurs typiques : <em>yesterday, last week / month / year, two days ago, in 2019, when I was ten, then, at that time</em>.</p>` },
    { type: "regle", titre: "Verbes réguliers : + ED",
      html: `<p>On ajoute <strong>-ed</strong> à la base verbale, quelle que soit la personne (il n'y a <strong>aucun -s</strong> au prétérit).</p>
      <p><span class="en">I worked, you worked, he worked, we worked…</span></p>` },
    { type: "tableau", titre: "Orthographe du -ed",
      entetes: ["Cas", "Règle", "Exemples"],
      lignes: [
        ["Cas général", "+ ed", "watch → watched, play → played"],
        ["Verbe terminé par -e", "+ d", "like → liked, live → lived"],
        ["Consonne + y", "y → ied", "study → studied, try → tried"],
        ["1 syllabe consonne-voyelle-consonne", "on double la consonne", "stop → stopped, plan → planned"],
        ["Verbe en -l (anglais britannique)", "on double le l", "travel → travelled"]
      ] },
    { type: "info", titre: "Prononciation du -ed (trois sons)",
      html: `<ul>
        <li>après un son sourd (p, k, f, s, sh, ch) → <strong>/t/</strong> : <em>worked, watched, helped</em></li>
        <li>après un son sonore ou une voyelle → <strong>/d/</strong> : <em>played, lived, opened</em></li>
        <li>après <strong>/t/</strong> ou <strong>/d/</strong> → <strong>/ɪd/</strong>, une syllabe en plus : <em>wanted, needed, decided</em></li>
      </ul>` },
    { type: "regle", titre: "Verbes irréguliers",
      html: `<p>Environ 100 verbes très fréquents ont un prétérit particulier, qu'il faut apprendre par cœur : <em>go → went, see → saw, take → took, buy → bought…</em></p>
      <p>Ils font partie du socle du lycée : utilise l'onglet <a href="#/verbes">Verbes irréguliers</a> pour les réviser régulièrement, 10 par jour.</p>` },
    { type: "tableau", titre: "Négation et question : l'auxiliaire DID",
      entetes: ["", "Régulier (watch)", "Irrégulier (go)"],
      lignes: [
        ["Affirmatif", "I watched TV.", "I went out."],
        ["Négatif", "I didn't watch TV.", "I didn't go out."],
        ["Question", "Did you watch TV?", "Did you go out?"],
        ["Réponse courte", "Yes, I did. / No, I didn't.", "Yes, I did. / No, I didn't."]
      ] },
    { type: "piege", titre: "Après DID, la base verbale",
      html: `<p><em>Did</em> porte déjà la marque du passé : le verbe qui suit revient à sa <strong>forme de base</strong>.</p>
      <ul>
        <li><span class="bad">I didn't went.</span> → <span class="good">I didn't go.</span></li>
        <li><span class="bad">Did you saw him?</span> → <span class="good">Did you see him?</span></li>
        <li><span class="bad">She didn't bought it.</span> → <span class="good">She didn't buy it.</span></li>
      </ul>` },
    { type: "regle", titre: "USED TO : ce qu'on faisait avant",
      html: `<p>Pour une habitude passée qui n'existe plus : <strong>used to + base verbale</strong>.</p>
      <ul>
        <li><span class="en">I used to play the piano.</span> = Avant, je jouais du piano (plus maintenant).</li>
        <li>Négation / question : <span class="en">I didn't use to like coffee. / Did you use to live here?</span> (sans -d)</li>
      </ul>` },
    { type: "exemples", titre: "Exemples types",
      items: [
        { en: "We visited London two years ago.", fr: "Nous avons visité Londres il y a deux ans." },
        { en: "She didn't understand the question.", fr: "Elle n'a pas compris la question." },
        { en: "Where did you go last summer?", fr: "Où es-tu allé l'été dernier ?" },
        { en: "When I was a child, I used to be afraid of the dark.", fr: "Quand j'étais enfant, j'avais peur du noir." }
      ] }
  ],
  aRetenir: [
    "Prétérit = action terminée à un moment précis du passé (yesterday, ago, in 2019).",
    "Réguliers : + ed, identique à toutes les personnes.",
    "Irréguliers : à apprendre par cœur (2e colonne).",
    "Négation / question : didn't + base verbale, Did + sujet + base verbale.",
    "Used to = habitude passée révolue."
  ]
});

window.LECONS.push({
  id: "preterit-continu",
  famille: "passe",
  titre: "Le prétérit continu (was / were + V-ing)",
  sousTitre: "Le décor d'un récit",
  resume: "Le temps qui décrit ce qui était en train de se passer quand un autre événement est survenu. Indispensable pour raconter une histoire au lycée.",
  objectifs: [
    "Former le prétérit continu",
    "L'articuler avec le prétérit simple grâce à WHEN et WHILE"
  ],
  sections: [
    { type: "regle", titre: "Formation",
      html: `<p><strong>was / were + verbe-ING</strong></p>
      <ul>
        <li>Affirmatif : <span class="en">I was watching TV. / They were playing.</span></li>
        <li>Négatif : <span class="en">He wasn't listening.</span></li>
        <li>Question : <span class="en">What were you doing?</span></li>
      </ul>` },
    { type: "regle", titre: "Trois emplois",
      html: `<ul>
        <li><strong>Action en cours dans le passé</strong> : <span class="en">At 8 p.m. I was having dinner.</span></li>
        <li><strong>Action interrompue</strong> par une autre : <span class="en">I was crossing the street when the accident happened.</span></li>
        <li><strong>Décor d'un récit</strong> : <span class="en">The sun was shining and the birds were singing.</span></li>
      </ul>` },
    { type: "astuce", titre: "WHEN et WHILE : la clé du récit",
      html: `<p>Retiens cette combinaison, très souvent demandée en évaluation :</p>
      <ul>
        <li>l'action <strong>longue</strong>, le décor → prétérit <strong>continu</strong>, souvent après <em>while</em></li>
        <li>l'action <strong>courte</strong> qui survient → prétérit <strong>simple</strong>, souvent après <em>when</em></li>
      </ul>
      <p><span class="en"><strong>While</strong> I <strong>was doing</strong> my homework, my phone <strong>rang</strong>.</span><br>
      <span class="en">I <strong>was doing</strong> my homework <strong>when</strong> my phone <strong>rang</strong>.</span></p>` },
    { type: "tableau", titre: "Simple ou continu au passé ?",
      entetes: ["Prétérit simple", "Prétérit continu"],
      lignes: [
        ["Action ponctuelle, terminée", "Action en cours, en arrière-plan"],
        ["Suite d'événements : I woke up, got dressed and left.", "Une seule action qui dure : I was sleeping."],
        ["Réponse à « qu'est-ce qui s'est passé ? »", "Réponse à « que faisais-tu à ce moment-là ? »"]
      ] },
    { type: "exemples", titre: "Exemples types",
      items: [
        { en: "What were you doing at 10 o'clock last night?", fr: "Que faisais-tu hier soir à 10 heures ?" },
        { en: "She was reading when the lights went out.", fr: "Elle lisait quand la lumière s'est éteinte." },
        { en: "It was raining, so we stayed at home.", fr: "Il pleuvait, alors nous sommes restés à la maison." }
      ] }
  ],
  aRetenir: [
    "Prétérit continu = was / were + V-ing.",
    "Il décrit ce qui était en train de se passer.",
    "While + action longue (continu), when + action courte (simple)."
  ]
});

window.LECONS.push({
  id: "present-perfect",
  famille: "passe",
  titre: "Le present perfect (have + participe passé)",
  sousTitre: "Le passé qui compte encore aujourd'hui",
  resume: "Un temps qui n'existe pas en français : il relie le passé au présent. Bilan, expérience, action qui continue.",
  objectifs: [
    "Former le present perfect avec le bon participe passé",
    "Comprendre ses trois emplois",
    "Maîtriser since, for, ever, never, already, yet, just"
  ],
  sections: [
    { type: "regle", titre: "Formation : HAVE / HAS + participe passé",
      html: `<p>Le participe passé, c'est la <strong>3e colonne</strong> des verbes irréguliers, ou le verbe + <strong>-ed</strong> s'il est régulier.</p>
      <ul>
        <li>Affirmatif : <span class="en">I have finished. / She has gone.</span> (contractions : I've, she's)</li>
        <li>Négatif : <span class="en">I haven't finished. / He hasn't seen it.</span></li>
        <li>Question : <span class="en">Have you finished? — Yes, I have.</span></li>
      </ul>` },
    { type: "regle", titre: "Trois emplois à connaître",
      html: `<ol>
        <li><strong>Un bilan, un résultat visible maintenant</strong> (sans date) :<br>
        <span class="en">I've lost my keys.</span> → conséquence : je ne peux pas rentrer.</li>
        <li><strong>Une expérience de vie</strong>, avec <em>ever / never</em> :<br>
        <span class="en">Have you ever been to England? — No, I've never been there.</span></li>
        <li><strong>Une action commencée dans le passé et qui dure encore</strong>, avec <em>since / for</em> :<br>
        <span class="en">I have lived here for ten years.</span> (et j'y habite toujours)</li>
      </ol>` },
    { type: "tableau", titre: "SINCE ou FOR ?",
      entetes: ["", "Sens", "Suivi de", "Exemple"],
      lignes: [
        ["since", "depuis (point de départ)", "une date, un moment précis", "since 2020, since Monday, since I was born"],
        ["for", "depuis / pendant (durée)", "une durée", "for three years, for two hours, for a long time"]
      ] },
    { type: "piege", titre: "Le piège de traduction n°1",
      html: `<p>Le français dit « <strong>j'habite ici depuis 10 ans</strong> » au <strong>présent</strong>. L'anglais utilise le <strong>present perfect</strong>.</p>
      <ul>
        <li><span class="bad">I live here since ten years.</span> → <span class="good">I have lived here for ten years.</span></li>
        <li><span class="bad">I learn English since 6 years.</span> → <span class="good">I have been learning English for six years.</span></li>
        <li><span class="bad">How long do you know him?</span> → <span class="good">How long have you known him?</span></li>
      </ul>` },
    { type: "tableau", titre: "Les petits mots du present perfect",
      entetes: ["Mot", "Sens", "Place", "Exemple"],
      lignes: [
        ["ever", "déjà (dans une question)", "avant le participe", "Have you ever tried sushi?"],
        ["never", "jamais", "avant le participe", "I have never seen this film."],
        ["already", "déjà (affirmatif)", "avant le participe", "She has already left."],
        ["yet", "déjà / pas encore", "en fin de phrase (question / négation)", "Have you finished yet? / I haven't finished yet."],
        ["just", "venir de", "avant le participe", "He has just arrived. (il vient d'arriver)"],
        ["so far / up to now", "jusqu'ici", "en fin de phrase", "We have written three pages so far."]
      ] },
    { type: "astuce", titre: "Le present perfect en BE + V-ing",
      html: `<p>Pour insister sur la <strong>durée</strong> d'une activité qui continue, on emploie <strong>have been + V-ing</strong> :</p>
      <p><span class="en">I've been waiting for an hour!</span> (j'attends depuis une heure)<br>
      <span class="en">She's been studying English since primary school.</span></p>` }
  ],
  aRetenir: [
    "Present perfect = have / has + participe passé (3e colonne).",
    "Il relie le passé au présent : bilan, expérience, action encore en cours.",
    "since + point de départ, for + durée.",
    "« Depuis » + situation actuelle → present perfect, jamais le présent.",
    "just = venir de ; already = déjà ; yet = encore / pas encore."
  ]
});

window.LECONS.push({
  id: "perfect-vs-preterit",
  famille: "passe",
  titre: "Present perfect ou prétérit ?",
  sousTitre: "La distinction la plus évaluée au lycée",
  resume: "Une méthode en une question : la phrase donne-t-elle un moment précis ? Si oui, prétérit. Sinon, present perfect.",
  objectifs: [
    "Trancher entre les deux temps de façon fiable",
    "Reconnaître les marqueurs de chaque temps",
    "Traduire correctement « j'ai fait »"
  ],
  sections: [
    { type: "regle", titre: "La question décisive",
      html: `<p><strong>« La phrase indique-t-elle QUAND l'action a eu lieu ? »</strong></p>
      <ul>
        <li><strong>OUI</strong> (hier, en 2019, il y a deux ans, quand j'étais petit) → <strong>prétérit</strong></li>
        <li><strong>NON</strong> (bilan, expérience, « depuis », résultat actuel) → <strong>present perfect</strong></li>
      </ul>
      <p>Autrement dit : dès qu'il y a une <strong>date ou un moment coupé du présent</strong>, le present perfect est interdit.</p>` },
    { type: "tableau", titre: "Comparaison ligne à ligne",
      entetes: ["Prétérit (moment précis)", "Present perfect (lien avec le présent)"],
      lignes: [
        ["I saw that film last night.", "I have seen that film. <em>(un jour, peu importe quand)</em>"],
        ["She went to Ireland in 2022.", "She has been to Ireland twice. <em>(expérience)</em>"],
        ["I lost my keys yesterday.", "I have lost my keys. <em>(je ne les ai toujours pas)</em>"],
        ["He lived in Paris for five years. <em>(c'est fini)</em>", "He has lived in Paris for five years. <em>(il y vit encore)</em>"],
        ["When did you arrive?", "Have you arrived yet?"]
      ] },
    { type: "tableau", titre: "Les marqueurs qui décident pour toi",
      entetes: ["→ Prétérit", "→ Present perfect"],
      lignes: [
        ["yesterday, last night / week / year", "since, for"],
        ["… ago (two days ago)", "ever, never"],
        ["in 2019, in July, at 5 o'clock", "already, yet, just"],
        ["When…?", "so far, up to now, recently, lately"],
        ["then, that day", "today, this week (période non finie)"]
      ] },
    { type: "piege", titre: "AGO et SINCE ne se mélangent pas",
      html: `<ul>
        <li><span class="good">I met him two years ago.</span> (prétérit + ago)</li>
        <li><span class="good">I have known him for two years.</span> / <span class="good">…since 2023.</span></li>
        <li><span class="bad">I have met him two years ago.</span> ❌</li>
        <li><span class="bad">I know him since two years.</span> ❌</li>
      </ul>` },
    { type: "astuce", titre: "Attention au passé composé français",
      html: `<p>Le passé composé français (« j'ai mangé ») se traduit <strong>tantôt</strong> par un prétérit, <strong>tantôt</strong> par un present perfect. Ne te fie jamais à la forme française, seulement au sens :</p>
      <ul>
        <li><em>J'ai mangé une pizza hier soir</em> → <span class="en">I ate a pizza last night.</span> (moment précis)</li>
        <li><em>Je n'ai pas faim, j'ai déjà mangé</em> → <span class="en">I'm not hungry, I've already eaten.</span> (bilan)</li>
      </ul>` }
  ],
  aRetenir: [
    "Moment précis exprimé → prétérit. Aucun moment précis → present perfect.",
    "ago / yesterday / last / in + année → prétérit obligatoire.",
    "since / for / ever / never / already / yet / just → present perfect.",
    "Le passé composé français ne donne aucune indication : traduis le sens, pas la forme."
  ]
});

/* ========================================================================== */
/* FAMILLE 3 — LE FUTUR ET LES MODAUX                                         */
/* ========================================================================== */

window.LECONS.push({
  id: "futur",
  famille: "futur",
  titre: "Exprimer le futur",
  sousTitre: "Will, be going to, présent continu",
  resume: "L'anglais n'a pas un temps du futur mais plusieurs façons d'en parler. Chacune correspond à une intention différente.",
  objectifs: [
    "Choisir entre will et be going to",
    "Utiliser le présent continu pour un rendez-vous prévu",
    "Ne pas mettre de futur après when, if, as soon as"
  ],
  sections: [
    { type: "tableau", titre: "Les trois façons de parler du futur",
      entetes: ["Forme", "Quand l'utiliser", "Exemple"],
      lignes: [
        ["WILL + base verbale", "Décision prise sur le moment, prédiction, promesse, offre", "It's cold — I'll close the window."],
        ["BE GOING TO + base verbale", "Intention déjà décidée, ou prédiction fondée sur un indice visible", "I'm going to study medicine. / Look at those clouds — it's going to rain."],
        ["Présent continu (BE + V-ing)", "Rendez-vous fixé, organisé, noté dans l'agenda", "I'm meeting Sarah at 6."]
      ] },
    { type: "regle", titre: "WILL en détail",
      html: `<p><strong>will + base verbale</strong>, identique à toutes les personnes.</p>
      <ul>
        <li>Contraction : <span class="en">I'll, you'll, she'll…</span></li>
        <li>Négation : <span class="en">will not = won't</span> → <span class="en">I won't tell anyone.</span></li>
        <li>Question : <span class="en">Will you help me?</span></li>
      </ul>
      <p>Emplois : prédiction (<span class="en">I think he will win.</span>), décision spontanée (<span class="en">OK, I'll do it.</span>), promesse (<span class="en">I won't forget.</span>), proposition (<span class="en">Shall I help you?</span>).</p>` },
    { type: "regle", titre: "BE GOING TO en détail",
      html: `<p><strong>am / is / are + going to + base verbale</strong>.</p>
      <ul>
        <li>Intention réfléchie : <span class="en">We're going to buy a new car next month.</span></li>
        <li>Prédiction avec preuve : <span class="en">She's going to have a baby.</span></li>
      </ul>
      <p>C'est l'équivalent du français « je vais + infinitif ».</p>` },
    { type: "piege", titre: "Jamais de WILL après when, if, as soon as, until, before, after",
      html: `<p>Dans une subordonnée de temps ou de condition, l'anglais utilise le <strong>présent</strong> là où le français met un futur.</p>
      <ul>
        <li><span class="bad">I will call you when I will arrive.</span> → <span class="good">I will call you when I arrive.</span></li>
        <li><span class="bad">If it will rain, we will stay home.</span> → <span class="good">If it rains, we will stay home.</span></li>
        <li><span class="good">As soon as she gets home, she'll text you.</span></li>
      </ul>` },
    { type: "astuce", titre: "Le futur proche à l'oral",
      html: `<p>Pour un horaire officiel (train, cinéma, cours), on emploie même le <strong>présent simple</strong> :<br>
      <span class="en">The train leaves at 7.40. / School starts on September 2nd.</span></p>` }
  ],
  aRetenir: [
    "will = décision spontanée, prédiction, promesse ; won't = négation.",
    "be going to = intention déjà décidée ou preuve visible.",
    "Présent continu = rendez-vous organisé.",
    "Après when / if / as soon as / until : présent, jamais will."
  ]
});

window.LECONS.push({
  id: "modaux",
  famille: "futur",
  titre: "Les modaux",
  sousTitre: "Can, must, should, may, might, could…",
  resume: "Les modaux expriment ton point de vue : capacité, obligation, conseil, probabilité, permission. Ils fonctionnent tous de la même façon.",
  objectifs: [
    "Appliquer les trois règles communes à tous les modaux",
    "Choisir le modal qui correspond au sens voulu",
    "Connaître les équivalents pour les temps où le modal n'existe pas"
  ],
  sections: [
    { type: "regle", titre: "Les trois règles d'or",
      html: `<ol>
        <li>Le modal est suivi de la <strong>base verbale</strong> (jamais de « to ») : <span class="good">She can swim.</span> / <span class="bad">She can to swim.</span></li>
        <li>Il ne prend <strong>jamais de -s</strong> à la 3e personne : <span class="bad">He cans</span> ❌ / <span class="bad">He musts</span> ❌</li>
        <li>Il est son <strong>propre auxiliaire</strong> : négation avec <em>not</em>, question par inversion. <span class="good">You mustn't shout. / Can I go out?</span> — jamais avec <em>do</em>.</li>
      </ol>` },
    { type: "tableau", titre: "Les principaux modaux",
      entetes: ["Modal", "Sens", "Exemple"],
      lignes: [
        ["can", "capacité, permission, possibilité", "I can speak Spanish. / Can I borrow your pen?"],
        ["can't", "impossibilité, interdiction", "You can't park here."],
        ["could", "capacité passée, demande polie, possibilité", "I could read at four. / Could you help me?"],
        ["must", "obligation forte (venant de soi), quasi-certitude", "I must revise tonight. / He must be tired."],
        ["mustn't", "interdiction", "You mustn't use your phone in class."],
        ["should / ought to", "conseil, recommandation", "You should go to bed earlier."],
        ["shouldn't", "déconseiller", "You shouldn't eat so much sugar."],
        ["may", "possibilité, permission formelle", "It may rain. / May I come in?"],
        ["might", "possibilité plus faible", "I might go out tonight."],
        ["will / would", "futur / conditionnel, demande polie", "Would you like a cup of tea?"],
        ["shall", "suggestion (1re personne)", "Shall we go?"]
      ] },
    { type: "piege", titre: "mustn't ≠ don't have to",
      html: `<p>Deux formes qui se ressemblent mais signifient l'inverse :</p>
      <ul>
        <li><strong>mustn't</strong> = c'est <strong>interdit</strong> → <span class="en">You mustn't smoke here.</span> (défense de fumer)</li>
        <li><strong>don't have to</strong> = ce n'est <strong>pas obligatoire</strong> → <span class="en">You don't have to come.</span> (tu n'es pas obligé)</li>
      </ul>` },
    { type: "tableau", titre: "MUST ou HAVE TO ?",
      entetes: ["", "MUST", "HAVE TO"],
      lignes: [
        ["Origine", "obligation que je m'impose, avis personnel", "obligation extérieure, règle"],
        ["Exemple", "I must stop wasting time.", "I have to wear a uniform at school."],
        ["Au passé", "n'existe pas → had to", "I had to leave early."],
        ["Au futur", "n'existe pas → will have to", "You will have to choose."]
      ] },
    { type: "regle", titre: "Les modaux n'ont pas tous les temps",
      html: `<p>Un modal ne se conjugue pas. Pour les temps manquants, on utilise un équivalent :</p>
      <ul>
        <li>can → <strong>be able to</strong> : <span class="en">I'll be able to drive next year.</span></li>
        <li>must → <strong>have to</strong> : <span class="en">She had to work all weekend.</span></li>
        <li>may / can (permission) → <strong>be allowed to</strong> : <span class="en">We weren't allowed to leave.</span></li>
      </ul>` },
    { type: "exemples", titre: "Exprimer une nuance",
      items: [
        { en: "You should revise your irregular verbs.", fr: "Tu devrais réviser tes verbes irréguliers.", note: "conseil" },
        { en: "He must be at home, his car is here.", fr: "Il doit être chez lui, sa voiture est là.", note: "quasi-certitude" },
        { en: "It might snow tomorrow.", fr: "Il neigera peut-être demain.", note: "possibilité" },
        { en: "Could you say that again, please?", fr: "Pourriez-vous répéter, s'il vous plaît ?", note: "politesse" }
      ] }
  ],
  aRetenir: [
    "Modal + base verbale, pas de -s, pas de to, pas de do.",
    "can = pouvoir/savoir ; must = devoir ; should = devrait ; may/might = peut-être.",
    "mustn't = interdit ≠ don't have to = pas obligatoire.",
    "Pas de passé pour les modaux : had to, was able to, was allowed to."
  ]
});

/* ========================================================================== */
/* FAMILLE 4 — LE GROUPE NOMINAL                                              */
/* ========================================================================== */

window.LECONS.push({
  id: "noms-quantite",
  famille: "nom",
  titre: "Les noms et la quantité",
  sousTitre: "Dénombrable / indénombrable, some, any, much, many",
  resume: "Savoir si un nom se compte ou non change tout : le pluriel, l'article, le quantifieur et même l'accord du verbe.",
  objectifs: [
    "Distinguer noms dénombrables et indénombrables",
    "Former les pluriels irréguliers",
    "Choisir entre some / any, much / many, few / little"
  ],
  sections: [
    { type: "regle", titre: "Dénombrable ou indénombrable ?",
      html: `<ul>
        <li><strong>Dénombrable</strong> : on peut le compter (one book, two books). Il a un pluriel et peut être précédé de <em>a / an</em>.</li>
        <li><strong>Indénombrable</strong> : matière, notion abstraite, liquide… Il n'a <strong>pas de pluriel</strong> et le verbe est au <strong>singulier</strong>.</li>
      </ul>
      <p>Indénombrables fréquents : <em>water, bread, money, music, information, advice, news, homework, luggage, furniture, work, time, weather, progress</em>.</p>` },
    { type: "piege", titre: "Des indénombrables qui piègent les francophones",
      html: `<ul>
        <li><span class="bad">an information / informations</span> → <span class="good">information</span> ou <span class="good">a piece of information</span></li>
        <li><span class="bad">an advice / advices</span> → <span class="good">advice</span> ou <span class="good">a piece of advice</span></li>
        <li><span class="bad">The news are good.</span> → <span class="good">The news is good.</span></li>
        <li><span class="bad">my homeworks</span> → <span class="good">my homework</span></li>
        <li><span class="bad">a furniture</span> → <span class="good">a piece of furniture</span></li>
      </ul>` },
    { type: "tableau", titre: "Le pluriel des noms",
      entetes: ["Cas", "Règle", "Exemples"],
      lignes: [
        ["Cas général", "+ s", "book → books"],
        ["-ch, -sh, -s, -x, -o", "+ es", "box → boxes, watch → watches, tomato → tomatoes"],
        ["consonne + y", "y → ies", "city → cities, baby → babies"],
        ["-f / -fe", "→ ves", "life → lives, knife → knives, leaf → leaves"],
        ["Pluriels irréguliers", "à apprendre", "man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice, person → people"],
        ["Pluriel identique", "aucun changement", "sheep, fish, deer, aircraft, series"]
      ] },
    { type: "tableau", titre: "Les quantifieurs",
      entetes: ["", "Dénombrable pluriel", "Indénombrable"],
      lignes: [
        ["Beaucoup de", "many books / a lot of books", "much water / a lot of water"],
        ["Peu de (négatif)", "few friends (trop peu)", "little money (trop peu)"],
        ["Un peu de (positif)", "a few friends (quelques-uns)", "a little money (un peu)"],
        ["Combien ?", "How many?", "How much?"],
        ["Quelques / du", "some / any", "some / any"]
      ] },
    { type: "regle", titre: "SOME ou ANY ?",
      html: `<ul>
        <li><strong>some</strong> → phrases affirmatives : <span class="en">I've got some questions.</span></li>
        <li><strong>any</strong> → négations et questions : <span class="en">I haven't got any questions. / Have you got any questions?</span></li>
        <li>Exception : <strong>some</strong> dans une question qui propose ou demande quelque chose : <span class="en">Would you like some tea?</span></li>
        <li><strong>any</strong> en phrase affirmative = « n'importe lequel » : <span class="en">Take any book you like.</span></li>
      </ul>
      <p>Composés : <em>somebody / anybody, something / anything, somewhere / anywhere</em> suivent la même logique.</p>` },
    { type: "astuce", titre: "much / many à l'affirmatif",
      html: `<p>À la forme affirmative, on préfère <strong>a lot of</strong> ; <em>much</em> et <em>many</em> s'emploient surtout dans les négations et les questions.</p>
      <p><span class="good">I have a lot of homework.</span> — <span class="good">I don't have much homework.</span> — <span class="good">How much homework do you have?</span></p>` }
  ],
  aRetenir: [
    "Indénombrable = pas de pluriel, verbe au singulier (information, advice, news, homework, money).",
    "many / few + dénombrable ; much / little + indénombrable ; a lot of + les deux.",
    "some → affirmatif ; any → négatif et interrogatif (sauf offre polie).",
    "Pluriels irréguliers : men, women, children, feet, teeth, people."
  ]
});

window.LECONS.push({
  id: "articles",
  famille: "nom",
  titre: "Les articles : a, an, the ou rien",
  sousTitre: "Le petit mot qui trahit un francophone",
  resume: "Là où le français met presque toujours un article, l'anglais l'omet très souvent. Voici quand mettre THE, quand mettre A/AN, et quand ne rien mettre du tout.",
  objectifs: [
    "Choisir entre a et an",
    "Savoir quand THE est obligatoire… et quand il est interdit",
    "Utiliser l'article zéro pour les généralités"
  ],
  sections: [
    { type: "regle", titre: "A / AN : un, une",
      html: `<p>Devant un nom dénombrable singulier, quand on parle de quelque chose pour la première fois ou de façon indéterminée.</p>
      <ul>
        <li><strong>a</strong> devant un <strong>son</strong> de consonne : <em>a book, a university</em> (« you-niversity »), <em>a European country</em></li>
        <li><strong>an</strong> devant un <strong>son</strong> de voyelle : <em>an apple, an hour</em> (le h est muet), <em>an English teacher</em></li>
      </ul>
      <p>C'est le <strong>son</strong> qui compte, pas la lettre.</p>` },
    { type: "regle", titre: "THE : le, la, les",
      html: `<p>On emploie THE quand l'interlocuteur sait <strong>de quoi précisément</strong> on parle :</p>
      <ul>
        <li>chose déjà mentionnée : <span class="en">I bought a book. The book was expensive.</span></li>
        <li>chose unique : <span class="en">the sun, the Earth, the president</span></li>
        <li>avec un superlatif ou un ordinal : <span class="en">the best, the first time</span></li>
        <li>précisée par un complément : <span class="en">the capital of Italy</span></li>
        <li>noms de pays au pluriel ou avec « of » : <span class="en">the United States, the UK, the Netherlands</span></li>
        <li>fleuves, mers, chaînes de montagnes : <span class="en">the Thames, the Alps</span></li>
      </ul>` },
    { type: "piege", titre: "L'article ZÉRO : ne rien mettre",
      html: `<p>C'est ici que les francophones se trompent le plus. Pas d'article :</p>
      <ul>
        <li>pour une <strong>généralité</strong> (pluriel ou indénombrable) : <span class="good">Dogs are loyal.</span> / <span class="bad">The dogs are loyal.</span> (= ces chiens-là)</li>
        <li>devant les <strong>noms de pays, villes, langues, matières scolaires</strong> : <span class="good">I like maths.</span> <span class="good">She speaks Italian.</span> <span class="good">France is beautiful.</span></li>
        <li>devant les <strong>repas, jours, mois, saisons</strong> : <span class="good">after lunch, on Monday, in July</span></li>
        <li>avec <em>school, hospital, church, prison, bed, home</em> quand on parle de leur fonction : <span class="good">I go to school. / He's in hospital.</span></li>
        <li>devant les <strong>sports et les loisirs</strong> : <span class="good">I play football.</span></li>
      </ul>` },
    { type: "tableau", titre: "Comparaison français / anglais",
      entetes: ["Français", "❌ Faux", "✅ Correct"],
      lignes: [
        ["J'aime la musique", "I like the music", "I like music"],
        ["Les Français aiment le fromage", "The French people like the cheese", "French people like cheese"],
        ["La vie est courte", "The life is short", "Life is short"],
        ["Je vais à l'école", "I go to the school", "I go to school"],
        ["Le lundi, j'ai sport", "The Monday…", "On Mondays, I have PE"],
        ["L'histoire est ma matière préférée", "The history is…", "History is my favourite subject"]
      ] },
    { type: "astuce", titre: "Le test rapide",
      html: `<p>Demande-toi : « Est-ce que je parle de <strong>ce</strong> truc précis, ou de la chose <strong>en général</strong> ? »<br>
      En général → pas d'article. Précis → the.</p>` }
  ],
  aRetenir: [
    "a devant un son de consonne, an devant un son de voyelle.",
    "the = on sait de quoi on parle précisément.",
    "Généralité (music, life, dogs, French people) → aucun article.",
    "Pas d'article devant les langues, matières, pays, repas, jours, sports."
  ]
});

window.LECONS.push({
  id: "possession",
  famille: "nom",
  titre: "Exprimer la possession",
  sousTitre: "Le génitif 's, les possessifs et les pronoms",
  resume: "En anglais, on ne dit pas « le livre de Paul » mais « Paul's book ». Il faut retourner la phrase.",
  objectifs: [
    "Utiliser le génitif 's et s'",
    "Ne pas confondre its / it's et your / you're",
    "Maîtriser le tableau des pronoms"
  ],
  sections: [
    { type: "regle", titre: "Le génitif : possesseur + 's + objet possédé",
      html: `<p>L'ordre est <strong>inversé</strong> par rapport au français.</p>
      <ul>
        <li><em>le vélo de mon frère</em> → <span class="en">my brother's bike</span></li>
        <li><em>la voiture des voisins</em> → <span class="en">the neighbours' car</span> (pluriel en -s → juste l'apostrophe)</li>
        <li><em>la chambre des enfants</em> → <span class="en">the children's bedroom</span> (pluriel irrégulier → 's)</li>
        <li>Chez quelqu'un : <span class="en">I'm at my grandmother's.</span></li>
      </ul>
      <p>Le génitif s'emploie surtout pour les <strong>personnes et les animaux</strong>. Pour les objets, on utilise plutôt <strong>of</strong> ou un nom composé : <span class="en">the end of the film, a bus stop</span>.</p>` },
    { type: "tableau", titre: "Le tableau complet des pronoms",
      entetes: ["Sujet", "Complément", "Déterminant possessif", "Pronom possessif", "Réfléchi"],
      lignes: [
        ["I", "me", "my", "mine", "myself"],
        ["you", "you", "your", "yours", "yourself"],
        ["he", "him", "his", "his", "himself"],
        ["she", "her", "her", "hers", "herself"],
        ["it", "it", "its", "—", "itself"],
        ["we", "us", "our", "ours", "ourselves"],
        ["you (pl.)", "you", "your", "yours", "yourselves"],
        ["they", "them", "their", "theirs", "themselves"]
      ] },
    { type: "piege", titre: "Le possessif s'accorde avec le POSSESSEUR",
      html: `<p>En français, « son livre » s'accorde avec l'objet. En anglais, il s'accorde avec la <strong>personne qui possède</strong>.</p>
      <ul>
        <li><em>Marie et son frère</em> → <span class="good">Mary and her brother</span> (Marie = elle → her)</li>
        <li><em>Paul et sa sœur</em> → <span class="good">Paul and his sister</span> (Paul = lui → his)</li>
      </ul>` },
    { type: "piege", titre: "Les confusions d'apostrophe",
      html: `<ul>
        <li><strong>its</strong> = son / sa (possessif) — <strong>it's</strong> = it is / it has</li>
        <li><strong>your</strong> = ton / votre — <strong>you're</strong> = you are</li>
        <li><strong>their</strong> = leur — <strong>they're</strong> = they are — <strong>there</strong> = là-bas</li>
        <li><strong>whose</strong> = à qui / dont — <strong>who's</strong> = who is</li>
      </ul>` },
    { type: "exemples", titre: "Exemples types",
      items: [
        { en: "This is my sister's phone, not mine.", fr: "C'est le téléphone de ma sœur, pas le mien." },
        { en: "The students' results were excellent.", fr: "Les résultats des élèves étaient excellents." },
        { en: "I did it myself.", fr: "Je l'ai fait moi-même." },
        { en: "It's a nice town, and its castle is famous.", fr: "C'est une jolie ville, et son château est célèbre." }
      ] }
  ],
  aRetenir: [
    "Possesseur + 's + objet : my father's car.",
    "Pluriel en -s → apostrophe seule : the girls' room.",
    "Le possessif s'accorde avec le possesseur : Mary and her brother.",
    "its (possessif) ≠ it's (it is)."
  ]
});

window.LECONS.push({
  id: "adjectifs",
  famille: "nom",
  titre: "Les adjectifs, comparatifs et superlatifs",
  sousTitre: "Décrire et comparer",
  resume: "Un adjectif anglais est invariable et se place avant le nom. Pour comparer, tout dépend de la longueur du mot.",
  objectifs: [
    "Placer les adjectifs correctement",
    "Former comparatifs et superlatifs, réguliers et irréguliers",
    "Utiliser as… as et too / enough"
  ],
  sections: [
    { type: "regle", titre: "Place et invariabilité",
      html: `<ul>
        <li>L'adjectif est <strong>invariable</strong> : <span class="good">two red cars</span>, jamais <span class="bad">two reds cars</span>.</li>
        <li>Il se place <strong>avant</strong> le nom : <span class="good">a beautiful house</span> (et non <span class="bad">a house beautiful</span>).</li>
        <li>Ou après BE, seem, look, feel : <span class="en">She looks tired.</span></li>
        <li>Ordre quand il y en a plusieurs : opinion → taille → âge → couleur → origine → matière.<br><span class="en">a lovely little old blue Italian sports car</span></li>
      </ul>` },
    { type: "tableau", titre: "Comparatif et superlatif",
      entetes: ["Type d'adjectif", "Comparatif (plus… que)", "Superlatif (le plus…)"],
      lignes: [
        ["Court (1 syllabe) : tall", "taller than", "the tallest"],
        ["Court en -e : nice", "nicer than", "the nicest"],
        ["Court C-V-C : big", "bigger than", "the biggest"],
        ["2 syllabes en -y : happy", "happier than", "the happiest"],
        ["Long (2 syllabes et +) : interesting", "more interesting than", "the most interesting"],
        ["Infériorité", "less + adjectif + than", "the least + adjectif"]
      ] },
    { type: "tableau", titre: "Les irréguliers à connaître par cœur",
      entetes: ["Adjectif", "Comparatif", "Superlatif"],
      lignes: [
        ["good", "better", "the best"],
        ["bad", "worse", "the worst"],
        ["far", "farther / further", "the farthest / furthest"],
        ["little", "less", "the least"],
        ["much / many", "more", "the most"]
      ] },
    { type: "regle", titre: "Comparer autrement",
      html: `<ul>
        <li><strong>as… as</strong> = aussi… que : <span class="en">He is as tall as his father.</span></li>
        <li><strong>not as… as</strong> = moins… que : <span class="en">This film isn't as good as the book.</span></li>
        <li><strong>the same as</strong> = le même que : <span class="en">My bag is the same as yours.</span></li>
        <li><strong>different from</strong> = différent de</li>
        <li><strong>more and more</strong> = de plus en plus : <span class="en">It's getting more and more difficult.</span></li>
        <li><strong>the more… the more…</strong> = plus… plus… : <span class="en">The more you practise, the better you get.</span></li>
      </ul>` },
    { type: "piege", titre: "too / enough / so / such",
      html: `<ul>
        <li><strong>too</strong> + adjectif = trop : <span class="en">It's too expensive.</span></li>
        <li>adjectif + <strong>enough</strong> = assez (l'adjectif vient AVANT) : <span class="en">He isn't old enough.</span></li>
        <li><strong>enough</strong> + nom : <span class="en">I don't have enough money.</span></li>
        <li><strong>so</strong> + adjectif / <strong>such a</strong> + nom : <span class="en">She's so nice! / It was such a good day!</span></li>
      </ul>
      <p>Et attention : <span class="bad">too much interesting</span> ❌ → <span class="good">too interesting</span> ou <span class="good">very interesting</span>.</p>` },
    { type: "info", titre: "-ED ou -ING ?",
      html: `<p>Deux adjectifs par verbe, et ils ne veulent pas dire la même chose :</p>
      <ul>
        <li><strong>-ing</strong> décrit la <strong>chose</strong> : <span class="en">The film was boring.</span> (le film est ennuyeux)</li>
        <li><strong>-ed</strong> décrit la <strong>personne</strong> qui ressent : <span class="en">I was bored.</span> (je m'ennuyais)</li>
      </ul>
      <p>Même logique : interesting/interested, tiring/tired, exciting/excited, surprising/surprised.</p>` }
  ],
  aRetenir: [
    "Adjectif invariable, placé avant le nom.",
    "Court → -er / the -est ; long → more / the most.",
    "good-better-the best, bad-worse-the worst.",
    "as tall as = aussi grand que ; not as … as = moins … que.",
    "I was bored (personne) ≠ It was boring (chose)."
  ]
});

window.LECONS.push({
  id: "prepositions",
  famille: "nom",
  titre: "Les prépositions de temps et de lieu",
  sousTitre: "in, on, at et les autres",
  resume: "Trois petites prépositions règlent presque tout : in, on, at. Le reste s'apprend par l'usage, avec quelques repères logiques.",
  objectifs: [
    "Choisir in / on / at pour le temps et le lieu",
    "Connaître les prépositions de mouvement",
    "Repérer les expressions figées"
  ],
  sections: [
    { type: "tableau", titre: "Prépositions de TEMPS",
      entetes: ["Préposition", "Emploi", "Exemples"],
      lignes: [
        ["AT", "heure précise, moments ponctuels", "at 7 o'clock, at noon, at night, at Christmas, at the weekend"],
        ["ON", "jours et dates", "on Monday, on 5 May, on my birthday, on Friday morning"],
        ["IN", "mois, saisons, années, siècles, parties de journée", "in July, in winter, in 2026, in the morning"],
        ["—", "aucune préposition", "today, tomorrow, yesterday, next week, last year, every day"]
      ] },
    { type: "astuce", titre: "Le principe de l'entonnoir",
      html: `<p>Du plus <strong>large</strong> au plus <strong>précis</strong> : <strong>IN</strong> (année, mois) → <strong>ON</strong> (jour) → <strong>AT</strong> (heure).<br>
      <span class="en">in 2026 → on 12 June → at 3 p.m.</span></p>` },
    { type: "tableau", titre: "Prépositions de LIEU",
      entetes: ["Préposition", "Emploi", "Exemples"],
      lignes: [
        ["AT", "un point, une adresse, un événement", "at the bus stop, at home, at school, at a party, at 10 Downing Street"],
        ["IN", "à l'intérieur d'un espace, ville, pays", "in the kitchen, in London, in France, in my bag"],
        ["ON", "sur une surface, une ligne", "on the table, on the wall, on the bus, on the second floor"]
      ] },
    { type: "tableau", titre: "Autres prépositions utiles",
      entetes: ["Préposition", "Sens", "Exemple"],
      lignes: [
        ["to", "vers (mouvement)", "I go to school."],
        ["from", "de (origine)", "She comes from Ireland."],
        ["into / out of", "dans / hors de", "He walked into the room."],
        ["under / above / over", "sous / au-dessus", "The cat is under the table."],
        ["between / among", "entre deux / parmi plusieurs", "between you and me"],
        ["next to / near", "à côté de / près de", "The bakery is next to the school."],
        ["in front of / behind", "devant / derrière", "I sit in front of the board."],
        ["opposite", "en face de", "The bank is opposite the church."],
        ["during / for / since", "pendant / pendant (durée) / depuis", "during the holidays"],
        ["until / by", "jusqu'à / d'ici à", "Finish it by Friday."]
      ] },
    { type: "piege", titre: "Expressions figées à mémoriser",
      html: `<ul>
        <li><span class="good">on TV</span>, <span class="good">on the radio</span>, <span class="good">on the phone</span>, <span class="good">on the Internet</span></li>
        <li><span class="good">at home / at school / at work</span> (sans article)</li>
        <li><span class="good">in the street</span> (GB) — <span class="good">on the street</span> (US)</li>
        <li><span class="good">on Monday</span> et non <span class="bad">the Monday</span></li>
        <li><span class="good">interested in</span>, <span class="good">good at</span>, <span class="good">afraid of</span>, <span class="good">depend on</span>, <span class="good">listen to</span>, <span class="good">look at</span>, <span class="good">wait for</span>, <span class="good">think about</span></li>
      </ul>
      <p>Attention : <span class="bad">I listen the radio</span> → <span class="good">I listen to the radio.</span> / <span class="bad">I wait my friend</span> → <span class="good">I wait for my friend.</span></p>` }
  ],
  aRetenir: [
    "Temps : at + heure, on + jour/date, in + mois/saison/année.",
    "Lieu : at + point, in + volume/ville, on + surface.",
    "Rien devant next, last, every, today, tomorrow.",
    "Verbes à préposition : listen to, wait for, look at, depend on."
  ]
});

/* ========================================================================== */
/* FAMILLE 5 — CONSTRUIRE DES PHRASES                                         */
/* ========================================================================== */

window.LECONS.push({
  id: "relatives",
  famille: "phrase",
  titre: "Les propositions relatives",
  sousTitre: "who, which, that, whose, where",
  resume: "Le moyen le plus simple d'allonger tes phrases et de gagner des points : relier deux idées avec un pronom relatif.",
  objectifs: [
    "Choisir le bon pronom relatif",
    "Savoir quand on peut le supprimer",
    "Éviter la répétition du sujet"
  ],
  sections: [
    { type: "tableau", titre: "Quel pronom relatif ?",
      entetes: ["Pronom", "Remplace", "Exemple"],
      lignes: [
        ["who", "une personne", "The girl who lives next door is Irish."],
        ["which", "une chose, un animal", "The film which won the prize is French."],
        ["that", "personne ou chose (plus familier)", "The book that I read was great."],
        ["whose", "possession (dont le / la)", "A student whose parents are teachers."],
        ["where", "un lieu", "The town where I grew up is small."],
        ["when", "un moment", "The day when we met…"],
        ["what", "ce qui / ce que (sans antécédent)", "I don't understand what you mean."]
      ] },
    { type: "piege", titre: "Ne pas répéter le sujet",
      html: `<p>Le pronom relatif <strong>remplace</strong> le mot : on ne le répète pas.</p>
      <ul>
        <li><span class="bad">The man who he lives here…</span> → <span class="good">The man who lives here…</span></li>
        <li><span class="bad">The book which I read it…</span> → <span class="good">The book which I read…</span></li>
      </ul>` },
    { type: "regle", titre: "Quand peut-on supprimer le relatif ?",
      html: `<p>Uniquement quand il est <strong>complément</strong> (c'est-à-dire quand il est immédiatement suivi d'un sujet).</p>
      <ul>
        <li><span class="en">The film (that) I saw yesterday was great.</span> → suppression possible : after « film » vient « I ».</li>
        <li><span class="en">The film that won the prize…</span> → suppression <strong>impossible</strong> : le relatif est sujet du verbe « won ».</li>
      </ul>` },
    { type: "info", titre: "WHAT ≠ WHICH",
      html: `<p><em>Ce qui / ce que</em> se traduit par <strong>what</strong> quand il n'y a pas d'antécédent :</p>
      <ul>
        <li><span class="good">I know what you mean.</span> (je sais ce que tu veux dire)</li>
        <li><span class="bad">I know that you mean.</span> ❌</li>
      </ul>
      <p>Mais <em>ce qui</em> qui reprend toute une phrase se dit <strong>which</strong> : <span class="en">He failed, which surprised everybody.</span></p>` },
    { type: "exemples", titre: "Fusionner deux phrases",
      items: [
        { en: "I met a girl. She speaks five languages. → I met a girl who speaks five languages.", fr: "J'ai rencontré une fille qui parle cinq langues." },
        { en: "This is the house. My grandparents live there. → This is the house where my grandparents live.", fr: "Voici la maison où vivent mes grands-parents." },
        { en: "That's the boy whose father is a pilot.", fr: "C'est le garçon dont le père est pilote." }
      ] }
  ],
  aRetenir: [
    "who = personne, which = chose, that = les deux.",
    "whose = dont le/la (possession), where = où (lieu).",
    "Ne jamais répéter le sujet après le relatif.",
    "Relatif complément → suppression possible (the film I saw)."
  ]
});

window.LECONS.push({
  id: "if-clauses",
  famille: "phrase",
  titre: "Les phrases avec IF",
  sousTitre: "Les trois types d'hypothèse",
  resume: "Trois schémas à connaître par cœur. Une fois le tableau mémorisé, ces phrases deviennent automatiques.",
  objectifs: [
    "Reconnaître les trois types de phrases hypothétiques",
    "Ne jamais mettre WILL après IF",
    "Utiliser WOULD dans la bonne partie de la phrase"
  ],
  sections: [
    { type: "tableau", titre: "Les trois schémas",
      entetes: ["Type", "Sens", "IF + …", "… résultat", "Exemple"],
      lignes: [
        ["Type 0", "vérité générale", "présent", "présent", "If you heat water, it boils."],
        ["Type 1", "condition réelle, possible", "présent simple", "will + base verbale", "If it rains, I will stay at home."],
        ["Type 2", "hypothèse imaginaire, irréelle", "prétérit", "would + base verbale", "If I had a car, I would drive to school."],
        ["Type 3", "regret sur le passé", "past perfect (had + p.p.)", "would have + p.p.", "If I had revised, I would have passed."]
      ] },
    { type: "piege", titre: "Jamais WILL ni WOULD après IF",
      html: `<ul>
        <li><span class="bad">If it will rain…</span> → <span class="good">If it rains…</span></li>
        <li><span class="bad">If I would be rich…</span> → <span class="good">If I were rich…</span></li>
      </ul>
      <p>Retiens le schéma : <strong>if + passé → would</strong> ; <strong>if + présent → will</strong>. Le modal est toujours dans <em>l'autre</em> partie de la phrase.</p>` },
    { type: "info", titre: "IF I WERE… (et pas « was »)",
      html: `<p>Au type 2, on emploie traditionnellement <strong>were</strong> à toutes les personnes, surtout dans l'expression figée :</p>
      <p><span class="en">If I were you, I would talk to your teacher.</span> = À ta place, je parlerais à ton professeur.</p>` },
    { type: "regle", titre: "L'ordre des deux parties",
      html: `<p>On peut commencer par l'une ou par l'autre. Avec « if » en premier, on met une <strong>virgule</strong> :</p>
      <ul>
        <li><span class="en">If you study, you will succeed.</span></li>
        <li><span class="en">You will succeed if you study.</span> (pas de virgule)</li>
      </ul>` },
    { type: "astuce", titre: "Les cousins de IF",
      html: `<ul>
        <li><strong>unless</strong> = à moins que / si… ne pas : <span class="en">You'll fail unless you work.</span></li>
        <li><strong>as long as / provided that</strong> = à condition que</li>
        <li><strong>I wish + prétérit</strong> = je regrette que / si seulement : <span class="en">I wish I had more time.</span></li>
      </ul>` }
  ],
  aRetenir: [
    "Type 1 : If + présent, … will + BV.",
    "Type 2 : If + prétérit, … would + BV.",
    "Type 3 : If + had + p.p., … would have + p.p.",
    "Jamais will ou would juste après if.",
    "If I were you… = à ta place…"
  ]
});

window.LECONS.push({
  id: "passif",
  famille: "phrase",
  titre: "La voix passive",
  sousTitre: "BE + participe passé",
  resume: "On utilise le passif quand ce qui compte, c'est l'action et non celui qui la fait. Très fréquent en anglais, surtout à l'écrit.",
  objectifs: [
    "Transformer une phrase active en phrase passive",
    "Conjuguer BE au bon temps",
    "Utiliser BY quand c'est nécessaire"
  ],
  sections: [
    { type: "regle", titre: "La formule",
      html: `<p><strong>Sujet + BE (au temps voulu) + participe passé (+ by + agent)</strong></p>
      <p>Le complément de la phrase active devient le sujet de la phrase passive :</p>
      <ul>
        <li>Actif : <span class="en">Shakespeare wrote this play.</span></li>
        <li>Passif : <span class="en">This play was written by Shakespeare.</span></li>
      </ul>
      <p>Seul BE change de temps ; le participe passé, lui, ne bouge jamais.</p>` },
    { type: "tableau", titre: "Le passif à tous les temps (exemple : to make)",
      entetes: ["Temps", "Actif", "Passif"],
      lignes: [
        ["Présent simple", "They make cars here.", "Cars are made here."],
        ["Prétérit", "They made the film in 2020.", "The film was made in 2020."],
        ["Present perfect", "They have chosen him.", "He has been chosen."],
        ["Futur", "They will announce the results.", "The results will be announced."],
        ["Modal", "They must repair it.", "It must be repaired."],
        ["Présent continu", "They are building a school.", "A school is being built."]
      ] },
    { type: "regle", titre: "Faut-il mettre BY ?",
      html: `<p>On ajoute <strong>by + agent</strong> seulement si l'information est utile.</p>
      <ul>
        <li>Utile : <span class="en">The theory was developed by Einstein.</span></li>
        <li>Inutile (on ne sait pas ou peu importe) : <span class="en">My bike was stolen.</span></li>
      </ul>
      <p>Le français emploie souvent « on » là où l'anglais utilise un passif : <em>On m'a dit que…</em> → <span class="en">I was told that…</span></p>` },
    { type: "astuce", titre: "Traduire le « on » français",
      html: `<ul>
        <li>passif : <em>On parle anglais ici</em> → <span class="en">English is spoken here.</span></li>
        <li><strong>you</strong> (généralité) : <em>On ne peut pas fumer ici</em> → <span class="en">You can't smoke here.</span></li>
        <li><strong>we</strong> (nous) : <em>On y va ?</em> → <span class="en">Shall we go?</span></li>
        <li><strong>people / they</strong> : <em>On dit que…</em> → <span class="en">People say that…</span></li>
      </ul>` }
  ],
  aRetenir: [
    "Passif = BE conjugué + participe passé.",
    "Seul BE porte le temps.",
    "by + agent uniquement si l'information est utile.",
    "Le « on » français se traduit souvent par un passif ou par you."
  ]
});

window.LECONS.push({
  id: "discours-indirect",
  famille: "phrase",
  titre: "Le discours indirect",
  sousTitre: "Rapporter les paroles de quelqu'un",
  resume: "Quand on rapporte ce que quelqu'un a dit, les temps et les repères reculent d'un cran vers le passé.",
  objectifs: [
    "Appliquer la concordance des temps",
    "Changer les pronoms et les marqueurs de temps",
    "Rapporter une question et un ordre"
  ],
  sections: [
    { type: "tableau", titre: "La concordance des temps",
      entetes: ["Discours direct", "Discours indirect"],
      lignes: [
        ["présent simple : \"I am tired.\"", "prétérit : He said he was tired."],
        ["présent continu : \"I'm working.\"", "prétérit continu : She said she was working."],
        ["prétérit : \"I saw him.\"", "past perfect : He said he had seen him."],
        ["present perfect : \"I have finished.\"", "past perfect : She said she had finished."],
        ["will : \"I will come.\"", "would : He said he would come."],
        ["can : \"I can swim.\"", "could : She said she could swim."],
        ["must : \"You must go.\"", "had to : He said I had to go."]
      ] },
    { type: "tableau", titre: "Les autres changements",
      entetes: ["Direct", "Indirect"],
      lignes: [
        ["I / my", "he, she / his, her"],
        ["now", "then"],
        ["today", "that day"],
        ["tomorrow", "the next day / the following day"],
        ["yesterday", "the day before / the previous day"],
        ["here", "there"],
        ["this", "that"],
        ["ago", "before"]
      ] },
    { type: "regle", titre: "Rapporter une question",
      html: `<p>On repasse à l'ordre <strong>sujet + verbe</strong> et on supprime l'auxiliaire DO.</p>
      <ul>
        <li>Question ouverte : <span class="en">\"Where do you live?\" → He asked me where I lived.</span></li>
        <li>Question fermée : on ajoute <strong>if</strong> ou <strong>whether</strong> : <span class="en">\"Are you ready?\" → She asked if I was ready.</span></li>
      </ul>
      <p class="bad">Jamais : He asked me where did I live.</p>` },
    { type: "regle", titre: "Rapporter un ordre ou un conseil",
      html: `<p><strong>tell / ask / advise + complément + to + base verbale</strong></p>
      <ul>
        <li><span class="en">\"Sit down!\" → The teacher told us to sit down.</span></li>
        <li><span class="en">\"Don't be late.\" → She told me not to be late.</span></li>
      </ul>` },
    { type: "piege", titre: "SAY ou TELL ?",
      html: `<ul>
        <li><strong>tell</strong> + quelqu'un : <span class="good">He told me that…</span></li>
        <li><strong>say</strong> sans complément de personne (ou avec « to ») : <span class="good">He said that… / He said to me that…</span></li>
        <li><span class="bad">He said me that…</span> ❌ / <span class="bad">He told that…</span> ❌</li>
      </ul>` }
  ],
  aRetenir: [
    "Verbe introducteur au passé → les temps reculent d'un cran.",
    "will → would, can → could, présent → prétérit, prétérit → past perfect.",
    "Question rapportée : ordre sujet + verbe, sans DO ; if / whether pour les questions fermées.",
    "Ordre rapporté : told somebody to + base verbale.",
    "tell + quelqu'un ; say (to) quelqu'un."
  ]
});

window.LECONS.push({
  id: "constructions-verbales",
  famille: "phrase",
  titre: "Les constructions verbales",
  sousTitre: "V + to / V + V-ing, make, let, want somebody to…",
  resume: "Après un verbe, faut-il « to », « -ing » ou rien du tout ? Voici les listes qui règlent 90 % des cas.",
  objectifs: [
    "Savoir quels verbes sont suivis de to + base verbale",
    "Savoir quels verbes sont suivis de -ing",
    "Construire correctement want / would like / make / let"
  ],
  sections: [
    { type: "tableau", titre: "Les trois constructions",
      entetes: ["Construction", "Verbes concernés", "Exemple"],
      lignes: [
        ["V + TO + base verbale", "want, would like, decide, hope, need, promise, refuse, try, learn, offer, agree, expect, seem, manage, forget, plan, choose", "I want to leave. / She decided to stay."],
        ["V + V-ing", "enjoy, like, love, hate, mind, finish, stop, avoid, suggest, practise, keep, spend time, can't stand, look forward to, be used to", "I enjoy reading. / He kept talking."],
        ["V + base verbale (sans to)", "make, let, les modaux, help (les deux possibles)", "She made me laugh. / Let me try."]
      ] },
    { type: "piege", titre: "La construction « want somebody to do »",
      html: `<p>Le français dit « je veux que tu viennes » ; l'anglais n'utilise <strong>pas</strong> « that ».</p>
      <ul>
        <li><span class="bad">I want that you come.</span> → <span class="good">I want you to come.</span></li>
        <li><span class="bad">She would like that I help her.</span> → <span class="good">She would like me to help her.</span></li>
        <li><span class="good">My parents don't want me to go out.</span></li>
      </ul>
      <p>Même schéma avec <em>ask, tell, expect, allow, advise</em> : <span class="en">The teacher asked us to be quiet.</span></p>` },
    { type: "regle", titre: "MAKE et LET : sans TO",
      html: `<ul>
        <li><strong>make somebody do</strong> = faire faire, obliger : <span class="en">My parents make me tidy my room.</span></li>
        <li><strong>let somebody do</strong> = laisser, permettre : <span class="en">They let me go out on Saturdays.</span></li>
      </ul>
      <p class="bad">Jamais : make me to tidy / let me to go.</p>` },
    { type: "info", titre: "STOP et REMEMBER changent de sens",
      html: `<ul>
        <li><span class="en">He stopped smoking.</span> = il a arrêté de fumer.</li>
        <li><span class="en">He stopped to smoke.</span> = il s'est arrêté pour fumer.</li>
        <li><span class="en">I remember locking the door.</span> = je me souviens de l'avoir fermée.</li>
        <li><span class="en">Remember to lock the door.</span> = n'oublie pas de la fermer.</li>
      </ul>` },
    { type: "regle", titre: "Le V-ing comme sujet ou après une préposition",
      html: `<p>Après une <strong>préposition</strong>, le verbe se met toujours en <strong>-ing</strong> :</p>
      <ul>
        <li><span class="en">I'm interested in learning Japanese.</span></li>
        <li><span class="en">She left without saying goodbye.</span></li>
        <li><span class="en">Thank you for helping me.</span></li>
        <li><span class="en">I'm good at drawing.</span></li>
      </ul>
      <p>Et en début de phrase (sujet) : <span class="en">Reading is my favourite hobby.</span></p>` }
  ],
  aRetenir: [
    "want / decide / hope / need + to + base verbale.",
    "enjoy / like / finish / avoid / stop + V-ing.",
    "make / let + quelqu'un + base verbale (sans to).",
    "« Je veux que tu… » = I want you to… (jamais « that »).",
    "Après une préposition : toujours -ing."
  ]
});

window.LECONS.push({
  id: "mots-liens",
  famille: "phrase",
  titre: "Les connecteurs logiques",
  sousTitre: "Structurer un paragraphe ou un argumentaire",
  resume: "Les petits mots qui font qu'un devoir passe de 10 à 15 : ils organisent les idées et montrent que tu maîtrises la langue.",
  objectifs: [
    "Enchaîner les idées avec des connecteurs variés",
    "Nuancer, opposer, illustrer, conclure",
    "Éviter de commencer toutes les phrases par « and » ou « but »"
  ],
  sections: [
    { type: "tableau", titre: "La boîte à outils des connecteurs",
      entetes: ["Fonction", "Connecteurs", "Exemple"],
      lignes: [
        ["Ajouter", "and, also, moreover, in addition, besides, furthermore", "Moreover, it is cheaper."],
        ["Opposer", "but, however, although, though, whereas, on the other hand, nevertheless", "Although it was raining, we went out."],
        ["Cause", "because, as, since, due to, because of", "I stayed home because I was ill."],
        ["Conséquence", "so, therefore, that's why, as a result, consequently", "It was late, so we left."],
        ["Illustrer", "for example, for instance, such as, like", "Some sports, such as rugby, are dangerous."],
        ["Ordonner", "first, then, after that, finally, eventually", "First, I will explain the problem."],
        ["Conclure", "to conclude, in conclusion, all in all, to sum up", "All in all, I think it is a good idea."],
        ["Donner son avis", "in my opinion, I think, I believe, from my point of view", "In my opinion, this rule is unfair."]
      ] },
    { type: "piege", titre: "because / because of / although / despite",
      html: `<ul>
        <li><strong>because</strong> + sujet + verbe : <span class="good">because it was cold</span></li>
        <li><strong>because of</strong> + nom : <span class="good">because of the cold weather</span></li>
        <li><strong>although / though</strong> + sujet + verbe : <span class="good">although he was tired</span></li>
        <li><strong>despite / in spite of</strong> + nom ou -ing : <span class="good">despite the rain / despite being tired</span></li>
      </ul>
      <p class="bad">Jamais : despite it was raining / because of it was cold.</p>` },
    { type: "info", titre: "Trois faux-amis de la liaison",
      html: `<ul>
        <li><em>Actuellement</em> = <span class="good">currently / at the moment</span> — <span class="en">actually</span> signifie « en fait ».</li>
        <li><em>Éventuellement</em> = <span class="good">possibly</span> — <span class="en">eventually</span> signifie « finalement ».</li>
        <li><em>En effet</em> = <span class="good">indeed</span> — <span class="en">in effect</span> signifie « en réalité ».</li>
      </ul>` },
    { type: "astuce", titre: "Un paragraphe d'expression écrite bien structuré",
      html: `<p><em>In my opinion,</em> teenagers should do more sport. <em>First of all,</em> it is good for their health. <em>Moreover,</em> it teaches them to work in a team. <em>However,</em> some people think it takes too much time. <em>All in all,</em> I believe the benefits are greater than the drawbacks.</p>
      <p>Cette structure (avis → argument 1 → argument 2 → objection → conclusion) fonctionne pour presque tous les sujets d'expression écrite au lycée.</p>` }
  ],
  aRetenir: [
    "because + phrase, because of + nom.",
    "although + phrase, despite / in spite of + nom ou -ing.",
    "however = cependant ; moreover = de plus ; therefore = donc.",
    "actually = en fait (pas « actuellement »)."
  ]
});

/* ========================================================================== */
/* FAMILLE 6 — MÉTHODE ET PIÈGES                                              */
/* ========================================================================== */

window.LECONS.push({
  id: "erreurs-francophones",
  famille: "methode",
  titre: "Les 20 erreurs typiques des francophones",
  sousTitre: "La check-list à relire avant chaque contrôle",
  resume: "Ces fautes reviennent dans presque toutes les copies. Les corriger fait gagner plusieurs points immédiatement.",
  objectifs: [
    "Identifier les calques du français",
    "Se relire efficacement",
    "Automatiser les bons réflexes"
  ],
  sections: [
    { type: "tableau", titre: "Les fautes qui coûtent le plus de points",
      entetes: ["#", "❌ Faux", "✅ Correct", "Pourquoi"],
      lignes: [
        ["1", "I have 15 years", "I am 15", "L'âge se dit avec BE"],
        ["2", "I am agree", "I agree", "« Agree » est un verbe, pas un adjectif"],
        ["3", "He don't like", "He doesn't like", "3e personne du singulier"],
        ["4", "She doesn't likes", "She doesn't like", "Après l'auxiliaire : base verbale"],
        ["5", "I didn't went", "I didn't go", "Après did : base verbale"],
        ["6", "I live here since 3 years", "I have lived here for 3 years", "« Depuis » → present perfect"],
        ["7", "I have seen him yesterday", "I saw him yesterday", "Date précise → prétérit"],
        ["8", "The people is nice", "People are nice", "People est un pluriel"],
        ["9", "I like the music", "I like music", "Généralité → pas d'article"],
        ["10", "Two reds cars", "Two red cars", "L'adjectif est invariable"],
        ["11", "A car red", "A red car", "L'adjectif se place avant le nom"],
        ["12", "I want that you come", "I want you to come", "Structure V + complément + to"],
        ["13", "He make me to laugh", "He makes me laugh", "make + base verbale"],
        ["14", "I am living in Paris since 2010", "I have lived in Paris since 2010", "Durée jusqu'à maintenant"],
        ["15", "Informations / advices", "Information / advice", "Indénombrables"],
        ["16", "I don't know nothing", "I don't know anything", "Une seule négation"],
        ["17", "If I will have time", "If I have time", "Pas de will après if"],
        ["18", "I go often to the cinema", "I often go to the cinema", "Place de l'adverbe"],
        ["19", "He said me", "He told me / He said to me", "say ≠ tell"],
        ["20", "I explain you the lesson", "I explain the lesson to you", "explain + chose + to + personne"]
      ] },
    { type: "tableau", titre: "Les faux-amis les plus fréquents",
      entetes: ["Mot anglais", "Signifie vraiment", "Pour dire le mot français, on utilise"],
      lignes: [
        ["actually", "en fait", "actuellement = currently, at present"],
        ["eventually", "finalement", "éventuellement = possibly"],
        ["library", "bibliothèque", "librairie = bookshop"],
        ["sensible", "raisonnable", "sensible = sensitive"],
        ["to attend", "assister à", "attendre = to wait for"],
        ["to pass an exam", "réussir un examen", "passer un examen = to take an exam"],
        ["a journey", "un voyage", "une journée = a day"],
        ["to support", "soutenir", "supporter (endurer) = to stand, to bear"],
        ["a location", "un emplacement", "une location = a rental"],
        ["to achieve", "accomplir, réussir", "achever = to complete, to finish"],
        ["a college", "une université (US)", "un collège = a secondary school"],
        ["deception", "tromperie", "déception = disappointment"],
        ["to resume", "reprendre", "résumer = to summarise"],
        ["a chance", "une opportunité", "la chance = luck"]
      ] },
    { type: "astuce", titre: "Ma check-list de relecture en 6 points",
      html: `<ol>
        <li>Chaque verbe au présent : ai-je mis le <strong>-s</strong> à he / she / it ?</li>
        <li>Chaque négation / question : ai-je un <strong>auxiliaire</strong>, et le verbe est-il à la base verbale ?</li>
        <li>Chaque verbe au passé : est-ce un <strong>irrégulier</strong> ? ai-je pris la bonne colonne ?</li>
        <li>Chaque adjectif : est-il <strong>invariable</strong> et placé <strong>avant</strong> le nom ?</li>
        <li>Chaque « depuis » : est-ce bien un <strong>present perfect</strong> avec since ou for ?</li>
        <li>Chaque article : est-ce une généralité ? alors <strong>je l'enlève</strong>.</li>
      </ol>` }
  ],
  aRetenir: [
    "Ne traduis jamais mot à mot : pense d'abord à la structure anglaise.",
    "Le -s de la 3e personne et l'auxiliaire sont les deux points les plus vérifiés par les professeurs.",
    "Relis toujours ta copie en cherchant une seule erreur à la fois."
  ]
});

window.LECONS.push({
  id: "methode-expression",
  famille: "methode",
  titre: "Méthode : s'exprimer à l'oral et à l'écrit",
  sousTitre: "Les phrases toutes faites qui sauvent",
  resume: "Un stock de phrases prêtes à l'emploi pour participer en classe, présenter un document et écrire un paragraphe argumenté.",
  objectifs: [
    "Réagir en classe sans bloquer",
    "Présenter un document en anglais",
    "Structurer une expression écrite"
  ],
  sections: [
    { type: "tableau", titre: "Survivre en cours (classroom English)",
      entetes: ["Situation", "À dire"],
      lignes: [
        ["Je n'ai pas compris", "Sorry, I didn't catch that. Could you repeat, please?"],
        ["Comment dit-on… ?", "How do you say « ordinateur » in English?"],
        ["Comment ça s'écrit ?", "How do you spell it?"],
        ["Je ne sais pas", "I'm not sure. / I have no idea."],
        ["Puis-je… ?", "May I go to the toilet, please?"],
        ["Je suis d'accord", "I agree with you. / That's true."],
        ["Je ne suis pas d'accord", "I don't agree. / I see your point, but…"],
        ["Gagner du temps", "Well… / Let me think… / That's a good question."]
      ] },
    { type: "tableau", titre: "Présenter un document",
      entetes: ["Étape", "Phrase type"],
      lignes: [
        ["Nature", "This document is an article / a photograph / an extract from…"],
        ["Source et date", "It was published in… in 2024. / It was taken from…"],
        ["Thème", "It deals with… / It focuses on… / The main topic is…"],
        ["Description", "In the foreground / In the background, we can see…"],
        ["Interprétation", "This suggests that… / It shows that… / We can assume that…"],
        ["Avis personnel", "As far as I am concerned… / To my mind…"]
      ] },
    { type: "regle", titre: "La structure d'un paragraphe argumenté",
      html: `<ol>
        <li><strong>Introduction</strong> : reformule le sujet et annonce ton avis.<br><em>Nowadays, many people wonder whether… In my opinion, …</em></li>
        <li><strong>Argument 1 + exemple</strong><br><em>First of all, … For instance, …</em></li>
        <li><strong>Argument 2 + exemple</strong><br><em>Moreover, … A good example is …</em></li>
        <li><strong>Nuance ou objection</strong><br><em>However, some people claim that… Nevertheless, …</em></li>
        <li><strong>Conclusion</strong><br><em>All in all, I firmly believe that…</em></li>
      </ol>` },
    { type: "astuce", titre: "Trois conseils qui font la différence",
      html: `<ul>
        <li><strong>Fais des phrases courtes.</strong> Une phrase simple et juste vaut mieux qu'une phrase longue et fausse.</li>
        <li><strong>Varie ton vocabulaire.</strong> Remplace <em>good</em> par <em>great, useful, helpful, valuable</em> ; <em>bad</em> par <em>harmful, awful, poor</em> ; <em>very</em> par <em>really, extremely, particularly</em>.</li>
        <li><strong>Écoute de l'anglais 10 minutes par jour</strong> (séries en VOST, chansons, podcasts pour apprenants). La régularité compte bien plus que la durée.</li>
      </ul>` },
    { type: "info", titre: "Une routine de révision efficace",
      html: `<ul>
        <li><strong>Lundi–vendredi</strong> : 10 verbes irréguliers + 1 leçon de grammaire + ses exercices.</li>
        <li><strong>Samedi</strong> : le mode Révision de ce site (questions mélangées).</li>
        <li><strong>Dimanche</strong> : réécris à la main les 5 phrases que tu as ratées dans la semaine.</li>
      </ul>
      <p>Réviser 15 minutes tous les jours est bien plus efficace que deux heures la veille du contrôle.</p>` }
  ],
  aRetenir: [
    "Apprends par cœur 10 phrases de classe : tu ne bloqueras plus à l'oral.",
    "Un paragraphe = avis + 2 arguments illustrés + objection + conclusion.",
    "Phrases courtes et justes > phrases longues et fausses.",
    "15 minutes par jour valent mieux que 2 heures la veille."
  ]
});
