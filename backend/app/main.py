from datetime import datetime, timezone
from typing import Any
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="M.I.R.A.G.E. Telemetry API", version="0.1.0")

# Local demonstration only. Replace with durable storage before real deployment.
LATEST: dict[str, dict[str, Any]] = {}

class Position(BaseModel):
    lat: float = Field(ge=-90, le=90)
    lon: float = Field(ge=-180, le=180)

class Metrics(BaseModel):
    bodyTempC: float | None = None
    heartBPM: float | None = None
    spo2Pct: float | None = None
    ambientC: float | None = None
    humidityPct: float | None = Field(default=None, ge=0, le=100)
    batteryPct: float | None = Field(default=None, ge=0, le=100)
    solarW: float | None = None
    waterL: float | None = Field(default=None, ge=0)

class TelemetryPacket(BaseModel):
    deviceId: str = Field(min_length=1, max_length=80)
    type: str
    ts: datetime
    metrics: Metrics
    pos: Position | None = None

@app.get("/health")
def health():
    return {"status": "ok", "service": "mirage-telemetry-api"}

@app.post("/api/telemetry")
def receive_telemetry(packet: TelemetryPacket):
    if packet.type != "telemetry":
        raise HTTPException(status_code=400, detail="Expected type='telemetry'")
    saved = packet.model_dump(mode="json")
    saved["receivedAt"] = datetime.now(timezone.utc).isoformat()
    LATEST[packet.deviceId] = saved
    return {"accepted": True, "deviceId": packet.deviceId}

@app.get("/api/devices/{device_id}/latest")
def latest_telemetry(device_id: str):
    packet = LATEST.get(device_id)
    if packet is None:
        raise HTTPException(status_code=404, detail="No telemetry received for this device")
    return packet
