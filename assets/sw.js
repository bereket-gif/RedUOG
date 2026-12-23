/* Remedial UOG 2019 — study reminder service worker.
   Shows the student's own plan reminders as phone notifications and
   opens today's lesson when tapped. No push server: reminders are
   scheduled by the site itself at the student's planned local time. */
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var target = new URL("../?study=today", self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var client = list[i];
        if (client.url && client.url.indexOf(new URL("../", self.registration.scope).href) === 0) {
          client.postMessage({ type: "reduog-study-today" });
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});
