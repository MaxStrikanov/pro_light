export const qviz = () => {
  // Данные квиза
const steps = [
  {
    key: 'object',
    title: 'Для какого объекта нужно подобрать комплект?',
    options: ['Актовый зал','Дом культуры','Уличная сцена','Театр','Кафе/ресторан','Ночной клуб','Выездные мероприятия']
  },
  {
    key: 'audience',
    title: 'Для кого нужно подобрать комплект?',
    options: ['Танцевальный коллектив','Музыкальный коллектив','Хор','Труппа','Гости кафе/ресторана','Гости ночного клуба','Универсальный']
  },
  {
    key: 'budget',
    title: 'Каков ваш ориентировочный бюджет на покупку?',
    options: ['До 100 000 ₽','До 300 000 ₽','До 500 000 ₽','До 1 000 000 ₽','Свыше 1 000 000 ₽']
  },
  {
    key: 'spec',
    title: 'У вас есть ТЗ на подбор оборудования?',
    options: ['Да, могу отправить по почте','Нет, нужна консультация']
  }
];

const state = {object:null, audience:null, budget:null, spec:null, step:0};

// DOM
const fixturesWrap = document.getElementById('fixtures');
const screenQuestion = document.getElementById('screenQuestion');
const screenStep = document.getElementById('screenStep');
const skipBtn = document.getElementById('screenSkip');
const meterFill = document.getElementById('meterFill');
const progressValue = document.getElementById('progressValue');
const roObject = document.getElementById('roObject');
const roAudience = document.getElementById('roAudience');
const roBudget = document.getElementById('roBudget');
const roSpec = document.getElementById('roSpec');
const pickedLabel = document.getElementById('pickedLabel');
const chipLed = document.getElementById('chipLed');
const screenSummary = document.getElementById('screenSummary');
const sumTags = document.getElementById('sumTags');

function renderStep(){
  const s = steps[state.step];
  screenQuestion.textContent = s.title;
  screenStep.textContent = `Вопрос ${state.step+1}/${steps.length}`;
  fixturesWrap.innerHTML = s.options.map(label => `
    <button class="fixture" data-label="${label.replace(/"/g,'&quot;')}">
      <span class="fixture__yoke"></span>
      <span class="fixture__head"><span class="fixture__led"></span></span>
      <span class="fixture__tag">${label}</span>
    </button>
  `).join('');

  fixturesWrap.querySelectorAll('.fixture').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      fixturesWrap.querySelectorAll('.fixture').forEach(b=>b.classList.remove('is-on'));
      btn.classList.add('is-on');
      selectOption(s.key, btn.dataset.label);
    });
  });

  pickedLabel.textContent = 'Выберите вариант';
}

function nextStep(){
  if (state.step < steps.length - 1){
    state.step++;
    renderStep();
    updateProgress();
  } else {
    finishQuiz();
  }
}

function selectOption(key, value){
  state[key] = value;
  // мигнём индикатором и обновим правую колонку
  chipLed.classList.add('live');
  setTimeout(()=>chipLed.classList.remove('live'), 500);
  pickedLabel.textContent = value;
  updateReadouts();
  updateProgress(true);
  // автопереход через 250 мс
  setTimeout(nextStep, 250);
}

function updateReadouts(){
  roObject.textContent = state.object || '—';
  roAudience.textContent = state.audience || '—';
  roBudget.textContent = state.budget || '—';
  roSpec.textContent = state.spec || '—';
}

function updateProgress(onAnswer=false){
  const answered = ['object','audience','budget','spec'].filter(k => !!state[k]).length;
  const total = steps.length;
  // если вызов без ответа, считаем по текущему шагу, иначе по количеству ответов
  const ratio = onAnswer ? answered/total : Math.max(answered, state.step)/total;
  const pct = Math.round(ratio*100);
  meterFill.style.width = pct + '%';
  progressValue.textContent = pct + '%';
}

function finishQuiz(){
  screenQuestion.textContent = 'Подбор сформирован';
  screenStep.textContent = 'Готово';
  fixturesWrap.innerHTML = '';
  updateReadouts();
  updateProgress(true);
  screenSummary.hidden = false;

  // быстрый «профиль» по выборам
  const tags = [];
  if (/улич/i.test(state.object||'')) tags.push('IP65');
  if (/театр/i.test(state.object||'')) tags.push('Тихие вентиляторы');
  if (/клуб/i.test(state.object||'') || /гости ночного/i.test(state.audience||'')) tags.push('RGBW + строб');
  if (/хор|коллектив/i.test(state.audience||'')) tags.push('Фронтальный белый');
  if (/свыше/i.test(state.budget||'')) tags.push('Премиум серия');
  if (/до 100 000|до 300 000/i.test(state.budget||'')) tags.push('Базовый набор');

  sumTags.innerHTML = tags.map(t=>`<span class="tag">${t}</span>`).join('') || '<span class="tag">Уточним детали</span>';
}

skipBtn.addEventListener('click', ()=>{
  // просто переход без записи ответа
  nextStep();
});

// старт
renderStep();
updateProgress();

}