# Backend scaffold

**Status: planned / not connected to the current frontend.**

The current website runs as a static application and simulates its data in the browser. This directory describes a possible API boundary for a later physical prototype.

## Proposed responsibilities

- Receive telemetry from the robot.
- Validate device identity, timestamps and metric ranges.
- Store telemetry and alert history in a database (not selected yet).
- Expose read-only endpoints for the dashboard.
- Receive SOS events and relay them to authorized clients.

## Proposed API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Service health |
| POST | `/api/telemetry` | Receive one telemetry packet matching `docs/MESSAGE_FORMAT.md` |
| GET | `/api/devices/{device_id}/latest` | Latest telemetry (planned) |

No database, authentication, authorization, persistence, TLS or production deployment is implemented here. Do not expose this scaffold publicly or use it for real safety-critical alerts.

## Run the optional starter

```bash
python -m venv .venv
# Activate the environment, then:
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

Open `http://localhost:8001/health`.

The starter accepts telemetry in memory for local interface testing only. Data is lost when the process restarts.
