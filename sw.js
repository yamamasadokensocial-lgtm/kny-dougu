// ホーム画面への「インストール」に必要な最小限のサービスワーカー（キャッシュはしない）
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
