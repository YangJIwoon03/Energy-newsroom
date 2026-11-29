function doGet(e) {
  const pageUrl = 'https://xnjsfnydhluvqztdivoo.supabase.co/storage/v1/object/public/power-newsroom/index.html?rev=20';
  const response = UrlFetchApp.fetch(pageUrl, {headers: {'Cache-Control': 'no-cache'}});
  let html = response.getContentText('UTF-8');
  const isSettings = !!(e && e.parameter && e.parameter.settings === '1');
  html = html.replace("new URLSearchParams(location.search).get('settings')==='1'", String(isSettings));
  return HtmlService.createHtmlOutput(html)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setTitle('에너지 뉴스룸');
}
