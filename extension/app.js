const $ = (id) => document.getElementById(id);
let fields = [];

function parse(raw) {
  const seen = new Set();
  return raw.split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !seen.has(l) && seen.add(l));
}

function render() {
  const q = $('filter').value.trim().toLowerCase();
  const list = $('results');
  list.textContent = '';
  const shown = fields.filter((f) => f.toLowerCase().includes(q));
  $('empty').hidden = shown.length > 0 || fields.length > 0;
  $('count').textContent = fields.length ? `${shown.length} of ${fields.length}` : '';

  for (const name of shown) {
    const li = document.createElement('li');
    const code = document.createElement('code');
    code.textContent = name;
    li.append(code);

    if (name.endsWith('__c')) {
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = 'custom';
      li.append(tag);
    }

    const copy = document.createElement('button');
    copy.className = 'copy';
    copy.textContent = 'Copy';
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(name);
      copy.textContent = 'Copied';
      setTimeout(() => { copy.textContent = 'Copy'; }, 900);
    });
    li.append(copy);
    list.append(li);
  }
}

$('save').addEventListener('click', async () => {
  fields = parse($('input').value);
  await chrome.storage.local.set({ fields });
  $('input').value = '';
  render();
});

$('clear').addEventListener('click', async () => {
  fields = [];
  await chrome.storage.local.remove('fields');
  render();
});

$('filter').addEventListener('input', render);

chrome.storage.local.get('fields').then(({ fields: saved }) => {
  fields = Array.isArray(saved) ? saved : [];
  render();
  (fields.length ? $('filter') : $('input')).focus();
});
