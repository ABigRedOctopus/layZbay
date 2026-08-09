// 130point has no GET deep-link and sits behind Cloudflare + reCAPTCHA, so we open a
// real tab and pre-fill the box. Submitting is left to the user: that is what clears
// the captcha. On a challenge page there is no input yet, so we keep watching until
// the real page renders one.
const LOG = '[layZbay]';

function visible(el) {
  const r = el.getBoundingClientRect();
  return r.width > 40 && r.height > 8; // ponytail: rect beats offsetParent, which is null on fixed headers
}

function findSearchInput() {
  const named = document.querySelector('input[name="searchValue"], #searchBar, input[type="search"]');
  if (named && visible(named)) return named;

  return [...document.querySelectorAll('input')].find(
    (el) => !['hidden', 'submit', 'button', 'checkbox', 'radio'].includes(el.type) && visible(el),
  );
}

function fill(input, query) {
  input.value = query;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  input.focus();
  console.log(LOG, 'filled', input.name || input.id || input.outerHTML.slice(0, 80));
}

chrome.storage.local.get({ pending130: '' }, ({ pending130 }) => {
  if (!pending130) return;

  const tryFill = () => {
    const input = findSearchInput();
    if (!input) return false;
    chrome.storage.local.remove('pending130');
    fill(input, pending130);
    return true;
  };

  if (tryFill()) return;

  console.log(LOG, 'no search input yet, watching for one');
  const observer = new MutationObserver(() => {
    if (tryFill()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 15000);
});
