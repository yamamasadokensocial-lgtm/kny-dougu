// ホーム画面への「インストール」と、通知（プッシュ）を受け持つサービスワーカー（キャッシュはしない）
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});

// 通知が届いたら表示する（中身は {title, body, url, tag}）
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  var opt = { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || '' } };
  if (d.tag) opt.tag = d.tag;
  e.waitUntil(self.registration.showNotification(d.title || 'KNY道具', opt));
});

// 通知を押したら、アプリのその画面を開く
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = new URL('./' + ((e.notification.data && e.notification.data.url) || ''), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) {  // 入口ページ（同じフォルダの他のページは除く）だけを使う
      var w = ws[i];
      if (new URL(w.url).pathname === new URL(self.registration.scope).pathname && 'navigate' in w) return w.navigate(url).then(function (x) { return (x || w).focus(); }).catch(function () { return self.clients.openWindow(url); });
    }
    return self.clients.openWindow(url);
  }));
});
