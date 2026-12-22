(() => {
  const body = document.currentScript.closest('.post-body');
  if (!body) return;

  function copyButton(source, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-live', 'polite');
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(source.textContent.trimEnd());
        button.textContent = 'Copied!';
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(source);
        button.textContent = 'Selected — copy manually';
      }
      setTimeout(() => { button.textContent = label; }, 2400);
    };
    return button;
  }

  for (const paragraph of body.querySelectorAll('blockquote > p:only-child')) {
    const button = copyButton(paragraph, 'Copy prompt');
    button.className = 'prompt-copy';
    paragraph.after(button);
  }

  for (const block of body.querySelectorAll('.highlight')) {
    const code = block.querySelector('pre code');
    if (!code) continue;
    const text = code.textContent;
    const label = document.createElement('code');
    if (text.startsWith('quarto-example/')) continue;
    if (code.dataset.lang === 'markdown') label.textContent = 'project/cultural/index.qmd';
    else if (code.dataset.lang === 'yaml') label.textContent = 'project/index.qmd';
    else if (code.dataset.lang === 'r') label.textContent = 'R console';
    else if (code.dataset.lang === 'bash') label.textContent = 'Terminal';
    else label.textContent = 'Prompt';
    const bar = document.createElement('div');
    bar.className = 'example-tools';
    bar.append(label, copyButton(code, 'Copy'));
    block.prepend(bar);
  }
})();
