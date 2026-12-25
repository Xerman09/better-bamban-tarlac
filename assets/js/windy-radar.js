'use strict';

/**
 * BetterBamban — Street Map / Live Typhoon Radar (Windy) Switcher
 * Centered at 15.2742, 120.5669 (Bamban, Tarlac, Region III).
 */
(function initWindyRadar() {
  const streetBtn = document.getElementById('map-tab-street');
  const radarBtn = document.getElementById('map-tab-windy');
  const streetPane = document.getElementById('map-pane-street');
  const radarPane = document.getElementById('map-pane-windy');
  const windyIframe = document.getElementById('windy-radar-iframe');

  if (!streetBtn || !radarBtn || !streetPane || !radarPane) return;

  const WINDY_SRC =
    'https://embed.windy.com/embed2.html?lat=15.2742&lon=120.5669&detailLat=15.2742&detailLon=120.5669&width=650&height=450&zoom=9&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=true&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1';

  function activate(mode) {
    const isWindy = mode === 'windy';
    streetBtn.classList.toggle('active', !isWindy);
    streetBtn.setAttribute('aria-selected', String(!isWindy));
    radarBtn.classList.toggle('active', isWindy);
    radarBtn.setAttribute('aria-selected', String(isWindy));

    streetPane.hidden = isWindy;
    radarPane.hidden = !isWindy;

    if (isWindy && windyIframe && !windyIframe.getAttribute('src')) {
      windyIframe.setAttribute('src', WINDY_SRC);
    }
  }

  streetBtn.addEventListener('click', () => activate('street'));
  radarBtn.addEventListener('click', () => activate('windy'));
})();
