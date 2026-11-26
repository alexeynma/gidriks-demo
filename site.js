const stages = [
  { image:'kurp.png', caption:'Комбинированная установка KURP', title:'Отделить мусор и песок', description:'Установка KURP объединяет механическую очистку и удаление песка. Для подбора пригодятся расход и характеристики стоков.', catalog:'https://hydrig.ru/oborudovanie/mehanicheskaya-ochistka/' },
  { image:'rss.png', caption:'Роторная воздуходувка RSS', title:'Подать воздух в биореактор', description:'Воздуходувки и аэраторы подбирают с учётом потребности в воздухе, глубины установки и режима работы.', catalog:'https://hydrig.ru/oborudovanie/biologicheskaya-ochistka/vozduhoduvka-rotornaya-rss/' },
  { image:'hd.png', caption:'Декантерная центрифуга HYDRIG HD', title:'Снизить влажность осадка', description:'Для подбора центрифуги или обезвоживателя пригодятся объём осадка, концентрация сухого вещества и требования к кеку.', catalog:'https://hydrig.ru/oborudovanie/mehanicheskoe-obezvozhivanie/gorizontalnaya-dekanternaya-tsentrifuga-hydrig-hd/' }
];
const buttons = [...document.querySelectorAll('[data-stage] button, button[data-stage]')];
const figure = document.querySelector('.equipment-view');
const image = document.querySelector('#product-image');
const form = document.querySelector('#brief');
const email = document.querySelector('#email-ready');
const status = document.querySelector('#form-status');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let revision = 0;
function clearDraft() {
  email.hidden = true;
  email.removeAttribute('href');
  status.textContent = '';
}
async function updateStage(index) {
  const current = ++revision;
  const entry = stages[index];
  const selected = buttons[index];
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
  figure.dataset.stage = index;
  document.querySelector('#stage-label').textContent = selected.textContent;
  document.querySelector('#product-title').textContent = entry.title;
  document.querySelector('#product-description').textContent = entry.description;
  document.querySelector('#catalog-link').href = entry.catalog;
  const next = new Image();
  next.src = '' + entry.image;
  try { await next.decode(); } catch { return; }
  if (current !== revision) return;
  image.src = next.src;
  image.alt = entry.caption;
  document.querySelector('#product-caption').textContent = entry.caption;
  image.getAnimations().forEach(animation => animation.cancel());
  if (!motion.matches) image.animate([{opacity:.4,transform:'translateX(24px) scale(1.035)'},{opacity:1,transform:'none'}],{duration:490,easing:'ease-out'});
}
buttons.forEach((button,index) => button.addEventListener('click', () => updateStage(index)));
document.querySelector('#stage-request').addEventListener('click', () => {
  form.elements.task.selectedIndex = Number(figure.dataset.stage);
  clearDraft();
});
form.addEventListener('input', clearDraft);
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const object = String(data.get('object')).trim();
  if (!object) { status.textContent = 'Укажите объект и тип стоков.'; form.elements.object.focus(); return; }
  const subject = 'Запрос HYDRIG — ' + data.get('task');
  const lines = ['Здравствуйте!', '', 'Задача: ' + data.get('task'), 'Объект и стоки: ' + object];
  if (data.get('flow')) lines.push('Расход, м³/сут: ' + data.get('flow'));
  if (data.get('description').trim()) lines.push('Комментарий: ' + data.get('description').trim());
  email.href = 'mailto:info@hydrig.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join(String.fromCharCode(13,10)));
  email.hidden = false;
  status.textContent = 'Черновик готов. Проверьте его перед отправкой.';
  email.focus();
});
