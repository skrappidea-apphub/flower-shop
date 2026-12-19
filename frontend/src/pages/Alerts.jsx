import { useEffect, useState } from 'react'
import api from '../services/api'

const Alerts = () => {
  const [alerts, setAlerts] = useState([])
  const [subscribed, setSubscribed] = useState(false)

  const loadAlerts = () => {
    api.get('/farmer/alerts').then(res => setAlerts(res.data.alerts))
  }

  useEffect(() => {
    loadAlerts()
  }, [])

  const enableMobileAlerts = async () => {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      alert('Push notifications not supported in this browser')
      return
    }

    const permission = await Notification.requestPermission()
    if (permission !== 'granted') {
      alert('Permission denied for notifications')
      return
    }

    try {
      const registration = await navigator.serviceWorker.register('/sw.js')
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array('BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U') // Demo key
      })

      await api.post('/farmer/subscribe-push', { subscription })
      setSubscribed(true)
      alert('Mobile alerts enabled! You will receive notifications when farmers upload stock.')
    } catch (err) {
      console.error(err)
      alert('Could not enable push. Using in-app alerts instead.')
    }
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1>Stock Alerts 📱</h1>
        <button onClick={enableMobileAlerts} className="btn">
          {subscribed ? 'Alerts Enabled' : 'Enable Mobile Alerts'}
        </button>
      </div>

      <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
        When a farmer uploads new stock, an alert is generated here and can be pushed to your mobile phone.
      </p>

      {alerts.length === 0 ? (
        <p>No alerts yet. Waiting for farmers to upload stock...</p>
      ) : (
        alerts.map(alert => (
          <div key={alert.id} className="card" style={{ padding: '16px', marginBottom: '12px', borderLeft: '4px solid var(--primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{alert.type === 'new_stock' ? '🆕 New Stock' : '🔄 Stock Update'}</strong>
              <span style={{ fontSize: '13px', color: 'var(--text-light)' }}>
                {new Date(alert.createdAt).toLocaleString()}
              </span>
            </div>
            <p style={{ margin: '8px 0' }}>{alert.message}</p>
            {alert.farmName && <p style={{ fontSize: '13px' }}>Farm: {alert.farmName}</p>}
            {alert.phone && <p style={{ fontSize: '13px' }}>Farmer Phone: {alert.phone}</p>}
          </div>
        ))
      )}
    </div>
  )
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export default Alerts