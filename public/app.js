const $ = (selector) => document.querySelector(selector);
const STORAGE_KEY = 'meu-semestre-tarefas';
const today = new Date();
const dayOffset = (amount) => { const date = new Date(); date.setDate(date.getDate() + amount); return date.toISOString().slice(0, 10); };
const starterTasks = [
  { id: 1, title: 'Finalizar exercícios de lógica', subject: 'Algoritmos', date: dayOffset(1), priority: 'high', done: false },
  { id: 2, title: 'Ler o capítulo sobre funções', subject: 'Programação I', date: dayOffset(3), priority: 'normal', done: false },
  { id: 3, title: 'Revisar anotações da aula', subject: 'Matemática discreta', date: dayOffset(-1), priority: 'normal', done: true },
];
let tasks = readTasks();
let activeFilter = 'all';
let toastTimer;

function readTasks() {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved === null ? starterTasks : JSON.parse(saved); }
  catch { return starterTasks; }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function escapeHtml(text) { return String(text).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char])); }
function formatDate(value) {
  if (!value) return 'Sem prazo';
  const date = new Date(`${value}T12:00:00`);
  if (value === new Date().toISOString().slice(0, 10)) return 'Hoje';
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  if (value === tomorrow.toISOString().slice(0, 10)) return 'Amanhã';
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' }).format(date).replace('.', '');
}
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('visible');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}
function render() {
  const search = $('#task-search').value.trim().toLocaleLowerCase('pt-BR');
  const visible = tasks.filter(task => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'done' ? task.done : !task.done);
    return matchesFilter && `${task.title} ${task.subject}`.toLocaleLowerCase('pt-BR').includes(search);
  }).sort((a, b) => Number(a.done) - Number(b.done) || a.date.localeCompare(b.date));
  const pending = tasks.filter(task => !task.done).length;
  const complete = tasks.filter(task => task.done).length;
  $('#total-count').textContent = tasks.length.toString().padStart(2, '0');
  $('#pending-count').textContent = pending.toString().padStart(2, '0');
  $('#done-count').textContent = complete.toString().padStart(2, '0');
  $('#all-badge').textContent = tasks.length;
  $('#progress-label').textContent = tasks.length ? `${Math.round(complete / tasks.length * 100)}% do caminho percorrido.` : 'Toda jornada começa com um passo.';
  $('#task-list').innerHTML = visible.map(task => {
    const overdue = !task.done && task.date < new Date().toISOString().slice(0, 10);
    return `<article class="task-card glass ${task.done ? 'is-done' : ''}"><button class="check-button ${task.done ? 'checked' : ''}" data-toggle="${task.id}" aria-label="${task.done ? 'Reabrir' : 'Concluir'} ${escapeHtml(task.title)}"><i data-lucide="check"></i></button><div class="task-main"><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(task.subject)}</span></div><span class="priority ${task.priority === 'high' ? 'priority-high' : ''}"><i data-lucide="${task.priority === 'high' ? 'flag' : 'minus'}"></i>${task.priority === 'high' ? 'Importante' : 'Tranquila'}</span><span class="task-date ${overdue ? 'overdue' : ''}"><i data-lucide="${overdue ? 'clock-3' : 'calendar'}"></i>${formatDate(task.date)}</span><button class="delete-button" data-delete="${task.id}" aria-label="Excluir ${escapeHtml(task.title)}"><i data-lucide="trash-2"></i></button></article>`;
  }).join('');
  const empty = visible.length === 0;
  $('#empty-state').classList.toggle('hidden', !empty);
  $('#task-list').classList.toggle('hidden', empty);
  $('#empty-title').textContent = tasks.length ? 'Nenhuma tarefa por aqui.' : 'Sua lista está em branco.';
  $('#empty-copy').textContent = tasks.length ? 'Tente mudar o filtro ou a busca.' : 'Adicione uma tarefa e organize seu próximo passo.';
  $('#empty-add').classList.toggle('hidden', tasks.length > 0);
  $('#clear-done').classList.toggle('hidden', complete === 0);
  window.lucide?.createIcons();
}
function openDialog() { $('#task-dialog').showModal(); $('#title-input').focus(); }
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === filter));
  render();
}
document.addEventListener('click', event => {
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) setFilter(filterButton.dataset.filter);
  const toggleButton = event.target.closest('[data-toggle]');
  if (toggleButton) {
    const task = tasks.find(item => item.id === Number(toggleButton.dataset.toggle));
    if (task) { task.done = !task.done; saveTasks(); render(); showToast(task.done ? 'Boa! Mais uma tarefa concluída.' : 'Tarefa voltou para a lista.'); }
  }
  const deleteButton = event.target.closest('[data-delete]');
  if (deleteButton) { tasks = tasks.filter(item => item.id !== Number(deleteButton.dataset.delete)); saveTasks(); render(); showToast('Tarefa removida.'); }
  if (event.target.closest('#open-form, #empty-add')) openDialog();
  if (event.target.closest('#close-dialog')) $('#task-dialog').close();
  if (event.target.closest('#clear-done')) { tasks = tasks.filter(task => !task.done); saveTasks(); render(); showToast('Tarefas concluídas removidas.'); }
});
$('#task-search').addEventListener('input', render);
$('#task-dialog').addEventListener('click', event => { if (event.target === $('#task-dialog')) $('#task-dialog').close(); });
$('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  tasks.push({ id: Date.now(), title: form.get('title').trim(), subject: form.get('subject').trim(), date: form.get('date'), priority: form.get('priority'), done: false });
  saveTasks(); event.currentTarget.reset(); $('#task-dialog').close(); setFilter('all'); showToast('Tarefa adicionada à sua lista.');
});
$('#today-label').textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: 'numeric', month: 'long' }).format(today).replace('.', '');
$('#date-input').min = new Date().toISOString().slice(0, 10);
render();
