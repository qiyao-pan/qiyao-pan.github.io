// Links to individual topics are shareable, and browser Back resets the filter.
const tags = [...document.querySelectorAll('[data-topic]')];
if (tags.length) {
  const reset = document.createElement('button');
  reset.className = 'reset';
  document.querySelector('.section-head').append(reset);
  const select = topic => {
    const url = new URL(location.href);
    if (topic) url.searchParams.set('topic', topic);
    else url.searchParams.delete('topic');
    history.pushState({}, '', url);
    filter();
  };
  function filter() {
    const param = new URLSearchParams(location.search).get('topic');
    const topic = tags.some(b => b.dataset.topic === param) ? param : null;
    reset.textContent = topic ? topic + '  ×' : '';
    reset.hidden = !topic;
    reset.setAttribute('aria-label', 'Clear topic filter');
    for (const entry of document.querySelectorAll('.entry')) {
      entry.hidden = !!topic && ![...entry.querySelectorAll('[data-topic]')].some(b => b.dataset.topic === topic);
    }
    for (const b of tags) b.setAttribute('aria-pressed', b.dataset.topic === topic);
  }
  for (const b of tags) b.onclick = () => select(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.topic);
  reset.onclick = () => select(null);
  window.addEventListener('popstate', filter);
  filter();
}
