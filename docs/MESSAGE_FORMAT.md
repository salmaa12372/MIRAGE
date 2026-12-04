# Device message format (simulator, backend and firmware share it)
```json
{"deviceId":"MIRAGE-01","type":"telemetry","ts":"2046-01-01T10:15:00Z",
 "metrics":{"bodyTempC":36.9,"heartBPM":78,"spo2Pct":97,"ambientC":34.2,"humidityPct":22,"batteryPct":78,"solarW":31,"waterL":2.1},
 "pos":{"lat":-24.72,"lon":15.28}}
```
SOS packets use `"type":"SOS"` with the same `pos` and a `vitals` object (see `frontend/js/cockpit.js`).
