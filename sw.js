// Do not cache API responses or any schedule. A stale copy must not survive sign-out.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (ev) => ev.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (ev) => {
  if (ev.request.mode === 'navigate')
    ev.respondWith(
      fetch(ev.request).catch(
        () =>
          new Response(
            '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ТЕХЛАБ</title><body style="font:17px system-ui;margin:32px;color:#262626"><h2>Нет соединения</h2>Для просмотра актуального расписания подключитесь к сети.<p><a href="/TECHLAB_Planner_Demo/">Повторить</a></p></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
          ),
      ),
    )
})
