// Neutral service worker retained for safe replacement of the former third-party ad worker.
self.addEventListener("install", event => { self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(self.clients.claim()); });
