(() => {
  const { downloads, survey } = window.SITE_CONFIG;

  for (const [platform, url] of Object.entries(downloads)) {
    if (!url) continue;
    const link = document.querySelector(`[data-download="${platform}"]`);
    link.href = url;
    link.hidden = false;
    document.querySelector(`[data-download-status="${platform}"]`).hidden = true;
  }

  const status = document.querySelector('[data-survey-status]');
  if (Date.now() >= Date.parse(survey.closesAt)) {
    status.textContent = 'この評価調査の回答受付は終了しました。';
    return;
  }
  if (!survey.url) return;

  document.querySelector('[data-survey-link]').href = survey.url;
  status.hidden = true;
  document.querySelector('[data-survey-details]').hidden = false;
})();
