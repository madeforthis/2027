(function () {
  var el = document.querySelector('.visitor .when');
  if (!el || !window.Intl) return;
  var zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  var codes = { Amsterdam: 'AMS', London: 'LDN', New_York: 'NYC', Los_Angeles: 'LAX', Tokyo: 'TYO', Zurich: 'ZRH',
    Copenhagen: 'CPH', Paramaribo: 'PBM', Curacao: 'CUR', Aruba: 'AUA', Mexico_City: 'MEX', Hong_Kong: 'HKG',
    Singapore: 'SIN', Dubai: 'DXB', Johannesburg: 'JNB', Nairobi: 'NBO', Kolkata: 'CCU', Calcutta: 'CCU',
    Bangkok: 'BKK', Jakarta: 'JKT', Seoul: 'SEL', Ho_Chi_Minh: 'SGN' };
  var city = zone.indexOf('/') > -1 && zone.indexOf('Etc/') !== 0 ? zone.split('/').pop() : '';
  var place = codes[city] || city.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();
  var date = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  var time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function show() {
    var now = new Date();
    var text = [place, date.format(now), time.format(now)].filter(Boolean).join('\u2002');
    if (el.textContent !== text) el.textContent = text;
  }
  /* de wereldbol draait mee: Amerika, Azie en Oceanie, anders Europa en Afrika */
  var globe = '\uD83C\uDF0D';
  if (/^America\/|^Pacific\/Honolulu$/.test(zone)) globe = '\uD83C\uDF0E';
  else if (/^(Asia|Australia|Pacific)\//.test(zone)) globe = '\uD83C\uDF0F';
  el.parentNode.querySelector('[aria-hidden]').textContent = globe;
  show();
  el.parentNode.hidden = false;
  setInterval(show, 1000);
})();
