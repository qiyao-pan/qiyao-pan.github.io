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
    const label = document.createElement('code');
    const previous = block.previousElementSibling;
    const filename = previous?.matches('p') && previous.querySelector(':scope > code:only-child');
    if (filename && previous.textContent.trim() === filename.textContent) {
      label.textContent = filename.textContent;
      previous.remove();
    } else {
      label.textContent = {r: 'R console', bash: 'Terminal'}[code.dataset.lang] || 'Code';
    }
    const bar = document.createElement('div');
    bar.className = 'example-tools';
    bar.append(label, copyButton(code, 'Copy'));
    block.prepend(bar);
  }
})();
