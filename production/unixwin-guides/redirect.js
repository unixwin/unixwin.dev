const destination = new URL(document.querySelector('a').href);
destination.search = location.search;
if (!['en','zh'].includes(destination.searchParams.get('lang'))) destination.searchParams.set('lang','en');
if (!destination.hash) destination.hash = location.hash;
location.replace(destination);
