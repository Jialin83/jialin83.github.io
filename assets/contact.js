'use strict';
const copyButton = document.querySelector('#contact .copy');
const address = document.querySelector('#contact .address');
const feedback = document.querySelector('#contact .feedback');
const zh = document.documentElement.lang === 'zh-Hans';

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    feedback.textContent = zh ? '邮箱地址已复制。' : 'Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = zh ? '请手动复制选中的邮箱地址。' : 'Please copy the selected email address manually.';
  }
});
