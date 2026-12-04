# M.I.R.A.G.E. Explorer Assistant

M.I.R.A.G.E. is a digital-twin concept for a robotic companion designed to assist an explorer in the Namib Desert.

## Current project status

The existing deliverable is a static, dependency-free web application. It simulates telemetry, GPS positions, alerts, robot controls and expedition-planning information in the browser.

**Important:** the folders added for `backend/`, `ai/`, `firmware/` and hardware documentation are engineering scaffolds and proposals. They do not mean that a physical robot, real sensor connection, trained mirage-detection model or production backend already exists.

## Run the current website

From the `frontend/` directory:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>.

You can also open `frontend/index.html` directly, but a local HTTP server is recommended for PWA/service-worker features.

## Repository structure

```text
mirage/
├── frontend/       Existing static website and digital twin
├── backend/        Optional telemetry API scaffold (FastAPI)
├── ai/             Mirage/vision analysis design notes and model interface plan
├── firmware/       ESP32 firmware scaffold and device integration notes
├── hardware/       Physical architecture, power notes and wiring-diagram location
├── docs/           Existing message format and technical documentation
├── reports/        Project report outline and validation checklist
└── docker/         Optional Nginx container for the static frontend
```

## Main website capabilities

- Home, About and Technology presentation
- Live dashboard with simulated telemetry, charts, map and alerts
- Explorer cockpit with health indicators, water, SOS and voice assistance
- Mission planning and smart checklists
- Interactive robot and component views
- PWA installation and offline support where supported

## Device message contract

The simulator/backend/firmware message format is documented in [`docs/MESSAGE_FORMAT.md`](docs/MESSAGE_FORMAT.md). Keep the contract synchronized if it changes.

## Development roadmap

1. Validate the website and its simulation scenarios.
2. Finalize the physical wiring and power architecture.
3. Select and test actual sensors, motors, battery and solar charging hardware.
4. Implement firmware and verify telemetry against the shared message format.
5. Connect a backend and replace browser simulation only after end-to-end tests.
6. Develop and validate vision features using real, labelled desert data.

## Safety and accuracy

All current website readings, GPS positions and detections are simulated, as documented in `docs/README-frontend.md`. Health readings are indicators only and are not medical diagnoses. Mirage or animal recognition must be treated as experimental until validated. Any physical prototype requires electrical, mechanical and field-safety review.
