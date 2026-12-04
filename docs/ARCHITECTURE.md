# M.I.R.A.G.E. system architecture

## Current digital-twin path

```text
Browser
  └── frontend/
      ├── UI pages and robot views
      ├── simulation engine
      ├── dashboard rendering
      ├── mission planning and checklists
      └── PWA/service worker
```

The current website generates simulated readings locally. It does not currently require the new backend scaffold.

## Proposed future connected path

```text
Sensors / GPS / battery monitor
          |
       ESP32
          |
   Wi-Fi / radio link
          |
    Backend API
          |
    Data storage
          |
  Web dashboard

Camera frame -> future AI vision service -> cautious alert -> dashboard
```

This is a target architecture, not an implemented end-to-end system. Communication technology, persistence, authentication and safety mechanisms remain to be designed.
