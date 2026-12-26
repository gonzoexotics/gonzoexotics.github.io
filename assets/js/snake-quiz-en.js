(function () {
  const app = document.getElementById('quiz-app');
  if (!app || !window.GonzoSnakeData || !window.GonzoSnakeEngine) return;

  const { species } = window.GonzoSnakeData;
  const { rank, scoreSpecies } = window.GonzoSnakeEngine;
  const reasonMap = {"planowana długość terrarium jest za mała dla rozsądnego docelowego planu": "the planned enclosure is too short for a reasonable adult setup", "poziom doświadczenia nie odpowiada wąskiemu marginesowi błędów tego gatunku": "your experience does not match the narrow margin for error of this species", "nie akceptujesz wielkości karmówki, której gatunek może wymagać jako dorosły": "you do not accept prey sizes the adult may require", "nie masz jeszcze pewnego planu na docelowe terrarium dużego gatunku": "you do not yet have a definite plan for a large adult enclosure", "deklarujesz zbyt mało czasu na kontrolę mikroklimatu tego gatunku": "you report too little time to monitor this species’ microclimate", "doświadczenie jest niższe niż rozsądny punkt wejścia": "experience is below a reasonable starting level", "deklarowana gotowość do kontroli mikroklimatu jest za niska": "your stated readiness to control the microclimate is too low", "chcesz unikać trudnego mikroklimatu": "you want to avoid a demanding microclimate", "chcesz unikać dużego terrarium": "you want to avoid a large enclosure", "chcesz unikać dużego węża": "you want to avoid a large snake", "chcesz unikać dużej karmówki": "you want to avoid large prey", "nie chcesz gatunku przede wszystkim do obserwacji": "you do not want a species primarily for observation", "szukasz spokojniejszego gatunku niż sugeruje profil obsługi": "you want a calmer species than its handling profile suggests", "przed zakupem trzeba najpierw zrozumieć różnicę między CBB a niezweryfikowanym pochodzeniem": "before purchase, understand the difference between CBB and unverified origin", "deklarowany horyzont opieki jest krótszy niż typowa długość życia gatunku": "your stated commitment is shorter than the species’ typical lifespan", "masz realną przestrzeń na docelowe terrarium": "you have real space for the adult enclosure", "deklarujesz poziom kontroli mikroklimatu odpowiedni do jego wymagań": "your stated microclimate management matches its needs", "Twoje oczekiwania są bliższe obserwacji niż regularnemu handlingowi": "your expectations favour observation rather than regular handling", "jego potencjał do spokojnej obsługi pasuje do Twoich oczekiwań": "its potential for calm handling matches your expectations"};
  const translateReason = text => reasonMap[text] || text;
  const explanation = result => result.conditional ? 'This is a conditional suggestion. Before choosing it, change this part of your plan: ' + result.blocks.map(translateReason).join('; ') + '.' : result.why.length ? 'This species ranks highly because ' + result.why.slice(0,2).map(translateReason).join(' and ') + '.' : 'The result reflects space, experience, climate and expectations.';
  const enclosureMap = {
    'minimum projektowane indywidualnie; docelowo pomieszczenie / zabudowa':'custom-designed minimum; eventual room / large enclosure',
    'projekt indywidualny: duża, zabezpieczona zabudowa z częścią wodną':'custom design: large, secure enclosure with an aquatic zone',
    'projekt indywidualny: pomieszczenie lub zabudowa z bezpieczną częścią wodną':'custom design: room or enclosure with a safe aquatic zone',
    'projekt indywidualny: duża zabudowa lub pomieszczenie dla dorosłego':'custom design: large enclosure or room for the adult'
  };
  const display = item => ({
    ...item, ...window.GonzoSnakeEnglish[item.id],
    experienceLevel: item.experienceLevel === 'początkujący' ? 'beginner' : item.experienceLevel,
    recommendedEnclosure: enclosureMap[item.recommendedEnclosure] || item.recommendedEnclosure,
    startupCost: item.startupCost.replace(' zł',' PLN'),
    imageCredit: item.imageCredit?.replace('Zdjęcie:','Photo:')
  });

  const makeQuestion = (key, title, options, help = '', multiple = false) => ({ key, title, options, help, multiple });
  const questions = [
    makeQuestion('experience', 'How would you rate your experience?', [['beginner', 'This is my first snake'], ['limited', 'I know the basics'], ['experienced', 'I have kept several species'], ['advanced', 'I have extensive experience']], 'Answer honestly — this is a safety filter.'),
    makeQuestion('space', 'How much actual length is available for the adult enclosure?', [[90, '90 cm'], [120, '120 cm'], [150, '150 cm'], [180, '180 cm'], [240, '240 cm'], [450, 'large custom enclosure / room']], 'Not someday. Select space that will be available for the adult snake.'),
    makeQuestion('adultPlan', 'Is an adult-sized enclosure guaranteed before purchase?', [['yes', 'yes, I have a concrete plan'], ['later', 'no, I hope to arrange it later']]),
    makeQuestion('size', 'What adult snake size do you want?', [['small', 'small'], ['medium', 'medium'], ['large', 'large'], ['giant', 'very large'], ['any', 'no preference']]),
    makeQuestion('handling', 'What do you expect from interaction?', [['regular', 'calm handling from time to time'], ['occasional', 'mainly observation, occasional interaction'], ['observation', 'a species primarily for observation'], ['looks', 'appearance; I will adapt care to the species']]),
    makeQuestion('temperament', 'How do you feel about fast or defensive behaviour?', [['calm', 'I prefer the calmest possible species'], ['active', 'I accept an active, faster animal'], ['any', 'I will assess the temperament of the individual']]),
    makeQuestion('type', 'Which type of environment interests you most?', [['terrestrial', 'terrestrial'], ['semi', 'semi-arboreal'], ['arboreal', 'arboreal'], ['any', 'no preference']]),
    makeQuestion('budget', 'What is your budget for the snake and complete setup?', [[1500, 'up to PLN 1,500'], [2500, 'about PLN 2,500'], [4500, 'about PLN 4,500'], [7000, 'about PLN 7,000'], [15000, 'PLN 15,000 or more']], 'The enclosure and thermostat matter more than initial savings.'),
    makeQuestion('climate', 'How prepared are you to manage the microclimate?', [[1, 'I prefer a straightforward, forgiving microclimate'], [2, 'I will ensure stable parameters'], [3, 'I accept regular measurements and adjustments'], [4, 'I am experienced with a demanding microclimate']]),
    makeQuestion('maintenance', 'How much routine work can you do each week?', [['basic', 'water, cleaning and basic checks'], ['regular', 'regular maintenance and parameter checks'], ['daily', 'daily observation is fine']]),
    makeQuestion('prey', 'What eventual prey size can you accept?', [['small', 'small rodents only'], ['rats', 'mice and rats'], ['large', 'large prey as well']]),
    makeQuestion('lifespan', 'How long are you prepared to provide care?', [['15', 'about 10–15 years'], ['25', '20 years or more'], ['any', 'long-term care']]),
    makeQuestion('cbb', 'Will you choose only healthy captive-bred animals from a verified source?', [['yes', 'yes — CBB and documentation'], ['wait', 'yes, even if I have to wait'], ['unknown', 'I do not yet know what that means']]),
    makeQuestion('breeding', 'Is breeding a goal?', [['no', 'no, I am interested in responsible care'], ['maybe', 'perhaps someday'], ['yes', 'yes, I am deliberately planning to breed']]),
    makeQuestion('avoid', 'What would you like to avoid?', [['microclimate', 'a demanding microclimate'], ['large-enclosure', 'a very large enclosure'], ['large-snake', 'a very large snake'], ['large-prey', 'large prey'], ['observation', 'a species primarily for observation']], 'You may choose multiple answers or skip.', true)
  ];

  let step = -1;
  let answers = {};
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character]));
  const photoStyle = item => item.image ? ` style="background-image:linear-gradient(180deg,transparent 25%,rgba(5,8,7,.82)),url('${escapeHtml(item.image.startsWith('http') ? item.image : '/' + item.image)}')"` : '';
  const photoCredit = item => item.imageCredit ? `<p class="photo-credit">${item.imageCreditUrl ? `<a href="${escapeHtml(item.imageCreditUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.imageCredit)}</a>` : escapeHtml(item.imageCredit)}</p>` : '';

  function renderStart() {
    app.innerHTML = '<article class="quiz-card quiz-start"><p class="snake-eyebrow">15 QUESTIONS • NO LOGIN</p><h2>Conditions first. Species second.</h2><p>After you answer, we will always show three possible directions. If one requires a change to your plan, we will say so clearly.</p><button class="snake-button" data-action="start">Start quiz</button></article>';
  }

  function renderQuestion() {
    const question = questions[step];
    const selected = answers[question.key];
    const options = question.options.map(([value, label]) => {
      const active = question.multiple ? (selected || []).includes(value) : selected === value;
      return `<button class="answer-option${active ? ' selected' : ''}" data-value="${escapeHtml(value)}" aria-pressed="${active}"><span>${escapeHtml(label)}</span><b>${active ? '✓' : '›'}</b></button>`;
    }).join('');
    app.innerHTML = `<article class="quiz-card"><p class="quiz-progress">Question ${step + 1} of ${questions.length}</p><div class="progress-track"><span style="width:${(step + 1) / questions.length * 100}%"></span></div><h2>${escapeHtml(question.title)}</h2>${question.help ? `<p class="quiz-help">${escapeHtml(question.help)}</p>` : ''}<div class="answer-options">${options}</div><div class="quiz-actions"><button class="snake-button secondary" data-action="back" ${step ? '' : 'disabled'}>Back</button><button class="snake-button" data-action="next" ${(!question.multiple && !selected) ? 'disabled' : ''}>${step === questions.length - 1 ? 'Show my top 3' : 'Next'}</button></div></article>`;
  }

  function renderCard(result, index) {
    const item = display(result.species);
    const normalLabels = ['Closest match', 'Second suggestion', 'Third suggestion'];
    const label = result.conditional ? `Conditional suggestion no. ${index + 1}` : normalLabels[index];
    return `<article class="result-card${result.conditional ? ' conditional-result' : ''}"><div class="snake-photo"${photoStyle(item)}><span>Suggestion ${index + 1} of 3</span></div><div class="result-copy"><p class="result-rank">${label} • ${result.score}/100</p><h2><em>${escapeHtml(item.scientificName)}</em><br>${escapeHtml(item.commonName)}</h2>${photoCredit(item)}<p>${escapeHtml(item.shortDescription)}</p><p class="result-why"><strong>${result.conditional ? 'What needs to change:' : 'Why it may fit:'}</strong> ${escapeHtml(explanation(result))}</p><dl class="quick-facts"><div><dt>Adult enclosure</dt><dd>${escapeHtml(item.recommendedEnclosure)}</dd></div><div><dt>Difficulty</dt><dd>${escapeHtml(item.experienceLevel)}</dd></div><div><dt>Initial cost</dt><dd>${escapeHtml(item.startupCost)}</dd></div></dl><a class="text-link" href="/english/compare-snakes/?species=${encodeURIComponent(item.id)}">Compare this species</a></div></article>`;
  }

  function renderResults() {
    const top = rank(species, answers).slice(0, 3);
    const topIds = new Set(top.map(result => result.species.id));
    const rejected = species.map(item => scoreSpecies(item, answers))
      .filter(result => !topIds.has(result.species.id) && (result.blocked || result.penalties.length > 1))
      .sort((a, b) => b.potentialScore - a.potentialScore)
      .slice(0, 3);

    if (top.length !== 3) {
      app.innerHTML = '<article class="quiz-card"><h2>We could not find three honest suggestions</h2><p>Change at least one condition regarding space, experience or prey size.</p><button class="snake-button" data-action="reset">Change answers</button></article>';
      return;
    }

    const ids = top.map(result => result.species.id).join(',');
    app.innerHTML = `<section class="result-intro"><p class="snake-eyebrow">YOUR TOP 3</p><h2>Three suggestions matched to your answers</h2><p>The best-matched species comes first. The other two cards show close alternatives. When conditions need to change, the card is clearly marked as conditional.</p></section><div class="result-list">${top.map(renderCard).join('')}</div>${rejected.length ? `<aside class="why-not"><h2>What we do not suggest with these answers</h2>${rejected.map(result => `<p><strong>${escapeHtml(display(result.species).commonName)}:</strong> ${escapeHtml(translateReason(result.blocks[0] || result.penalties[0]))}.</p>`).join('')}</aside>` : ''}<div class="result-actions"><a class="snake-button" href="/english/compare-snakes/?species=${encodeURIComponent(ids)}">Compare my top 3</a><button class="snake-button secondary" data-action="reset">Change answers</button></div><p class="tool-note">The result is a starting point. Before purchase, check health, CBB, documentation and prepare the adult enclosure.</p>`;
  }

  app.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'start') { step = 0; renderQuestion(); return; }
    if (action === 'back') { step = Math.max(0, step - 1); renderQuestion(); return; }
    if (action === 'next') { step === questions.length - 1 ? renderResults() : (step += 1, renderQuestion()); return; }
    if (action === 'reset') { step = -1; answers = {}; renderStart(); return; }

    const question = questions[step];
    if (!question || button.dataset.value === undefined) return;
    const raw = button.dataset.value;
    const value = ['space', 'budget', 'climate'].includes(question.key) ? Number(raw) : raw;
    if (question.multiple) {
      const previous = answers[question.key] || [];
      answers[question.key] = previous.includes(value) ? previous.filter(item => item !== value) : [...previous, value];
    } else {
      answers[question.key] = value;
    }
    renderQuestion();
  });

  renderStart();
})();

