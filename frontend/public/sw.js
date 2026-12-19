self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : { title: 'Bloomify Alert', body: 'New farmer stock uploaded!' }
  const options = {
    body: data.body || 'A farmer just uploaded new flower stock.',
    icon: '/vite.svg',
    badge: '/vite.svg',
    vibrate: [200, 100, 200],
    data: { url: '/alerts' }
  }
  event.waitUntil(
    self.registration.showNotification(data.title || '🌸 New Stock Alert', options)
  )
})

self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  )
})