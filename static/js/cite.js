(function () {
  function padTwo(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function getLocalIsoDate() {
    var now = new Date();
    return (
      now.getFullYear() +
      '-' +
      padTwo(now.getMonth() + 1) +
      '-' +
      padTwo(now.getDate())
    );
  }

  function escapeBibtexValue(str) {
    if (!str) return '';
    return String(str)
      .split(/(\$[^$]+\$)/g)
      .map(function (segment, idx) {
        if (idx % 2 === 1) {
          return segment;
        }
        return segment.replace(/\\([%&#])|([%&#])/g, function (_, esc, raw) {
          return esc ? '\\' + esc : '\\' + raw;
        });
      })
      .join('');
  }

  function formatBibtexAuthors(raw, alreadyBibtex) {
    if (!raw) return '';
    var text = String(raw).trim();
    if (alreadyBibtex || !text) return text;
    text = text.replace(/,\s+and\s+/gi, ' and ');
    text = text.replace(/,\s+(?!(?:Jr\.?|Sr\.?|II|III|IV)\b)/g, ' and ');
    return text;
  }

  function sanitizeKeyPart(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
  }

  function makePageCiteKey(slug) {
    var clean = sanitizeKeyPart(slug) || 'problem';
    return 'pcompendium_' + clean;
  }

  function makeMainCiteKey(main, fallbackSlug) {
    var formattedAuthors = formatBibtexAuthors(main.authors, main.authorsAlreadyBibtex);
    var firstAuthor = formattedAuthors ? formattedAuthors.split(/\s+and\s+/i)[0].trim() : '';
    var authorToken = '';
    if (firstAuthor) {
      if (firstAuthor.indexOf(',') !== -1) {
        authorToken = firstAuthor.split(',')[0].trim();
      } else {
        var parts = firstAuthor.split(/\s+/);
        authorToken = parts[parts.length - 1] || '';
      }
    }
    var cleanAuthor = authorToken
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    var cleanYear = String(main.year || '').replace(/[^0-9]/g, '');
    if (!cleanAuthor) {
      cleanAuthor = sanitizeKeyPart(fallbackSlug) || 'reference';
    }
    return cleanAuthor + cleanYear;
  }

  function formatBibtexEntry(type, key, fields) {
    var maxLen = fields.reduce(function (acc, item) {
      return Math.max(acc, item[0].length);
    }, 0);
    var lines = fields.map(function (item) {
      var name = item[0];
      var pad = ' '.repeat(maxLen - name.length);
      var val = item[2] ? '{' + item[1] + '}' : item[1];
      return '  ' + name + pad + ' = {' + val + '}';
    });
    return '@' + type + '{' + key + ',\n' + lines.join(',\n') + '\n}';
  }

  function buildPageBibtex(page) {
    var key = makePageCiteKey(page.slug);
    var titleText = page.title || '';
    if (page.acronym && titleText.indexOf(page.acronym) === -1) {
      titleText = titleText + ' (' + page.acronym + ')';
    }
    var fields = [];
    if (page.author) {
      fields.push(['author', escapeBibtexValue(page.author), false]);
    }
    if (titleText) {
      fields.push(['title', escapeBibtexValue(titleText), true]);
    }
    if (page.compendiumTitle) {
      fields.push(['howpublished', escapeBibtexValue(page.compendiumTitle), false]);
    }
    if (page.year) {
      fields.push(['year', String(page.year), false]);
    }
    if (page.url) {
      fields.push(['url', String(page.url), false]);
    }
    fields.push(['note', 'Accessed: ' + getLocalIsoDate(), false]);

    return {
      key: key,
      bibtex: formatBibtexEntry('misc', key, fields)
    };
  }

  function buildMainBibtex(main, fallbackSlug) {
    var key = makeMainCiteKey(main, fallbackSlug);
    var type = main.kind === 'book' ? 'book' : 'misc';
    var fields = [];
    var authors = formatBibtexAuthors(main.authors, main.authorsAlreadyBibtex);
    if (authors) {
      fields.push(['author', escapeBibtexValue(authors), false]);
    }
    if (main.title) {
      fields.push(['title', escapeBibtexValue(main.title), true]);
    }
    if (main.publisher) {
      fields.push(['publisher', escapeBibtexValue(main.publisher), false]);
    }
    if (main.year) {
      fields.push(['year', String(main.year), false]);
    }
    if (main.doi) {
      fields.push(['doi', String(main.doi), false]);
    }
    if (main.url) {
      fields.push(['url', String(main.url), false]);
    }
    if (main.note) {
      fields.push(['note', escapeBibtexValue(main.note), false]);
    } else if (!authors && !main.title && main.citation) {
      fields.push(['note', escapeBibtexValue(main.citation), false]);
    }

    return {
      key: key,
      bibtex: formatBibtexEntry(type, key, fields)
    };
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          resolve();
        } else {
          reject(new Error('Copy command was unsuccessful'));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var openBtn = document.getElementById('cite-open-button');
    var dialog = document.getElementById('cite-dialog');
    if (!openBtn || !dialog || !dialog.dataset.citation) return;

    var payload;
    try {
      payload = JSON.parse(dialog.dataset.citation);
    } catch (err) {
      return;
    }

    var closeBtn = document.getElementById('cite-close-button');
    var tabs = Array.prototype.slice.call(dialog.querySelectorAll('.cite-tab'));
    var panel = document.getElementById('cite-panel');
    var contextEl = document.getElementById('cite-context');
    var codeEl = document.getElementById('cite-bibtex-code');
    var copyBtn = document.getElementById('cite-copy-button');
    var copyIcon = copyBtn ? copyBtn.querySelector('.material-symbols-outlined') : null;
    var copyLabel = copyBtn ? copyBtn.querySelector('.cite-copy-label') : null;
    var downloadBtn = document.getElementById('cite-download-button');
    var statusEl = document.getElementById('cite-status');

    var activeTarget = 'page';
    var copyTimer = null;

    function getCurrentEntry() {
      if (activeTarget === 'main' && payload.main) {
        return buildMainBibtex(payload.main, payload.page ? payload.page.slug : 'problem');
      }
      return buildPageBibtex(payload.page || {});
    }

    function resetCopyFeedback() {
      if (copyTimer) {
        window.clearTimeout(copyTimer);
        copyTimer = null;
      }
      if (copyIcon) copyIcon.textContent = 'content_copy';
      if (copyLabel) copyLabel.textContent = 'Copy BibTeX';
      if (statusEl) statusEl.textContent = '';
    }

    function renderTarget(target) {
      if (target === 'main' && !payload.main) {
        target = 'page';
      }
      activeTarget = target;

      tabs.forEach(function (tab) {
        var isSelected = tab.getAttribute('data-cite-target') === activeTarget;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected && panel) {
          panel.setAttribute('aria-labelledby', tab.id);
        }
      });

      if (contextEl) {
        if (activeTarget === 'main' && payload.main) {
          contextEl.textContent = 'Main reference for this problem (Reference [1]).';
        } else {
          contextEl.textContent = 'Cite this problem page on the P-completeness Compendium.';
        }
      }

      var entry = getCurrentEntry();
      if (codeEl) {
        codeEl.textContent = entry.bibtex;
      }
      resetCopyFeedback();
    }

    function openDialog() {
      renderTarget(activeTarget);
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      var selectedTab = tabs.find(function (t) {
        return t.getAttribute('aria-selected') === 'true';
      });
      if (selectedTab) {
        selectedTab.focus();
      }
    }

    function closeDialog() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      resetCopyFeedback();
      openBtn.focus();
    }

    openBtn.addEventListener('click', openDialog);

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDialog);
    }

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    dialog.addEventListener('cancel', function () {
      resetCopyFeedback();
    });

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        renderTarget(tab.getAttribute('data-cite-target'));
      });

      tab.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        if (tabs.length < 2) return;
        event.preventDefault();
        var nextIndex =
          event.key === 'ArrowRight'
            ? (index + 1) % tabs.length
            : (index - 1 + tabs.length) % tabs.length;
        var nextTab = tabs[nextIndex];
        renderTarget(nextTab.getAttribute('data-cite-target'));
        nextTab.focus();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var entry = getCurrentEntry();
        copyText(entry.bibtex)
          .then(function () {
            if (copyTimer) window.clearTimeout(copyTimer);
            if (copyIcon) copyIcon.textContent = 'check';
            if (copyLabel) copyLabel.textContent = 'Copied!';
            if (statusEl) statusEl.textContent = 'BibTeX copied to clipboard.';
            copyTimer = window.setTimeout(function () {
              if (copyIcon) copyIcon.textContent = 'content_copy';
              if (copyLabel) copyLabel.textContent = 'Copy BibTeX';
              if (statusEl) statusEl.textContent = '';
              copyTimer = null;
            }, 2000);
          })
          .catch(function () {
            if (statusEl) statusEl.textContent = 'Could not copy automatically. Please copy from the box above.';
          });
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        var entry = getCurrentEntry();
        var blob = new Blob([entry.bibtex + '\n'], {
          type: 'application/x-bibtex;charset=utf-8'
        });
        var blobUrl = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = blobUrl;
        link.download = entry.key + '.bib';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(function () {
          URL.revokeObjectURL(blobUrl);
        }, 1000);
        if (statusEl) {
          statusEl.textContent = 'Downloaded ' + entry.key + '.bib.';
        }
      });
    }
  });
})();
