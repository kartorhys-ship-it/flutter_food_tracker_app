const repository = 'kartorhys-ship-it/flutter_food_tracker_app';
const github = `https://github.com/${repository}`;
const api = `https://api.github.com/repos/${repository}`;

const definitions = [
  ['Static analysis', 'Analyze', '.github/workflows/flutter-verification.yml', 'CI workflow'],
  ['Form-rule unit tests', 'Run form-rule unit tests', 'test/food_form_rules_test.dart', 'Unit test source'],
  ['Widget tests', 'Run widget tests', 'test/widget_test.dart', 'Widget test source'],
];

const ui = Object.fromEntries(
  ['refresh', 'message', 'run-panel', 'run-title', 'run-meta', 'run-status',
   'run-link', 'commit-link', 'job-link', 'checks', 'runs']
    .map((id) => [id, document.getElementById(id)]),
);
const timestamp = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
let runs = [];
let selectedId;
let selectionRequest = 0;

function status(value) {
  const labels = {
    success: ['Passed', 'success'],
    failure: ['Failed', 'failure'],
    timed_out: ['Timed out', 'failure'],
    action_required: ['Action required', 'failure'],
    cancelled: ['Cancelled', 'neutral'],
    skipped: ['Skipped', 'neutral'],
    neutral: ['Neutral', 'neutral'],
    in_progress: ['Running', 'active'],
    queued: ['Queued', 'active'],
    pending: ['Pending', 'active'],
    waiting: ['Waiting', 'active'],
    requested: ['Requested', 'active'],
    not_recorded: ['No result', 'neutral'],
  };
  return labels[value] ?? ['Unknown', 'neutral'];
}

function setStatus(element, value) {
  const [label, tone] = status(value);
  element.textContent = label;
  element.dataset.tone = tone;
}

function statusBadge(value) {
  const element = document.createElement('span');
  element.className = 'status';
  setStatus(element, value);
  return element;
}

async function request(path) {
  const response = await fetch(api + path, {
    headers: { Accept: 'application/vnd.github+json' },
    cache: 'no-cache',
    signal: AbortSignal.timeout(12000),
  });
  if (response.status === 403 || response.status === 429) {
    throw new Error('GitHub declined or rate-limited the request. Try again later or open GitHub Actions.');
  }
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}.`);
  return response.json();
}

function renderHistory() {
  ui.runs.replaceChildren(...runs.map((run) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'run-option';
    button.setAttribute('aria-pressed', String(run.id === selectedId));
    button.addEventListener('click', () => showRun(run).catch(showError));

    const number = document.createElement('strong');
    number.textContent = `#${run.run_number}`;
    const details = document.createElement('span');
    details.textContent = run.display_title || run.name;
    const meta = document.createElement('small');
    meta.textContent = `${run.head_sha.slice(0, 7)} · ${timestamp.format(new Date(run.created_at))}`;
    details.append(meta);
    button.append(number, details, statusBadge(run.conclusion ?? run.status));
    item.append(button);
    return item;
  }));
}

function renderChecks(run, steps) {
  ui.checks.replaceChildren(...definitions.map(([label, stepName, file, linkLabel]) => {
    const step = steps.find((candidate) => candidate.name === stepName);
    const card = document.createElement('article');
    card.className = 'check';
    const title = document.createElement('h3');
    title.textContent = label;
    const link = document.createElement('a');
    link.href = `${github}/blob/${run.head_sha}/${file}`;
    link.textContent = linkLabel;
    card.append(title, statusBadge(step?.conclusion ?? step?.status ?? 'not_recorded'));
    if (step) card.append(link);
    return card;
  }));
}

async function showRun(run) {
  const requestId = ++selectionRequest;
  selectedId = run.id;
  renderHistory();
  ui['run-panel'].hidden = false;
  ui['run-title'].textContent = `Run #${run.run_number}`;
  ui['run-meta'].textContent = `Tested commit ${run.head_sha.slice(0, 7)} · ${timestamp.format(new Date(run.created_at))}`;
  setStatus(ui['run-status'], run.conclusion ?? run.status);
  ui['run-link'].href = `${github}/actions/runs/${run.id}`;
  ui['commit-link'].href = `${github}/commit/${run.head_sha}`;
  ui['job-link'].hidden = true;
  renderChecks(run, []);
  ui.message.textContent = `Loading checks for run #${run.run_number}…`;
  try {
    const data = await request(`/actions/runs/${run.id}/attempts/${run.run_attempt}/jobs`);
    if (requestId !== selectionRequest) return;
    const job = data.jobs.find((entry) => entry.name.startsWith('Analyze and run'));
    const steps = job?.steps ?? [];
    renderChecks(run, steps);
    if (job) {
      ui['job-link'].href = `${github}/actions/runs/${run.id}/job/${job.id}`;
      ui['job-link'].hidden = false;
    }
    ui.message.textContent = steps.length
      ? `GitHub Actions results fetched at ${timestamp.format(new Date())}.`
      : 'No verification steps have been recorded for this run yet.';
  } catch (error) {
    if (requestId === selectionRequest) showError(error);
  }
}

function showError(error) {
  ui.message.textContent = `Unable to load live results. ${error.message}`;
}

async function refresh() {
  ui.refresh.disabled = true;
  ui.message.textContent = 'Loading GitHub Actions results…';
  try {
    const data = await request('/actions/workflows/flutter-verification.yml/runs?branch=main&per_page=8');
    runs = data.workflow_runs;
    if (runs.length) await showRun(runs[0]);
    else {
      ui['run-panel'].hidden = true;
      ui.runs.replaceChildren();
      ui.message.textContent = 'No verification runs were found on main.';
    }
  } catch (error) {
    showError(error);
  } finally {
    ui.refresh.disabled = false;
  }
}

ui.refresh.addEventListener('click', refresh);
await refresh();
