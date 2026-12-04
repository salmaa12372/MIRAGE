# M.I.R.A.G.E. - Hardware Diagrams

This folder contains the visual documentation of the M.I.R.A.G.E. robotic companion's physical, mechanical and electronic architecture.

The diagrams illustrate the proposed hardware design, component organization, electrical connections and energy management system.

## 1. Diagrams Overview

The folder is organized into three types of technical illustrations:

| Diagram Type | Description |
|---|---|
| Concept Illustration | Visual representation of the robot's physical design and component placement. |
| Proposed Wiring | Preliminary electrical connections between the main electronic components. |
| Validated Wiring | Electrical diagrams verified and tested with the actual hardware components. |

## 2. Mechanical Architecture

Mechanical diagrams illustrate the physical structure of M.I.R.A.G.E., including:

- Four-wheel all-terrain mobility system.
- Sand-beige upper body and dark lower chassis.
- Integrated photovoltaic panels.
- Front camera and environmental sensors.
- Protective chassis and electronic compartments.
- Speaker, LEDs and external interfaces.

These illustrations communicate the intended physical design and component placement.

**Status:** Concept design.

## 3. Electronic Architecture

The proposed electronic architecture includes the following components:

| Component | Main Function |
|---|---|
| Raspberry Pi | Main processing, coordination and computer vision. |
| ESP32 | Sensor acquisition, connectivity and peripheral communication. |
| Solar panel | Converts sunlight into electrical energy. |
| Solar charge controller | Manages battery charging. |
| Rechargeable battery | Stores energy for the robot. |
| Relay module | Controls compatible electrical loads. |
| GPS module | Provides robot positioning. |
| Environmental sensors | Measure temperature, humidity and atmospheric pressure. |
| Camera | Captures images for terrain observation and future vision analysis. |
| Motor drivers | Control the four electric motors. |
| Speaker and LEDs | Provide audio and visual notifications. |

The proposed energy flow is:

**Photovoltaic Panel → Solar Charge Controller → Battery → Protected and Regulated Power Distribution → Electronic Components**

The final electrical connections depend on the selected component models and their electrical specifications.

## 4. Diagram Status and Validation

Every diagram must be identified according to its actual development status.

- **Concept:** Represents the intended physical or electronic design.
- **Proposed:** Shows preliminary connections that have not yet been physically tested.
- **Validated:** Represents connections verified with the selected hardware through appropriate testing.

A proposed wiring diagram must never be presented as a tested or validated circuit.

## 5. Electrical Safety Considerations

Before physical implementation:

- Verify voltage and current compatibility.
- Select a solar charge controller compatible with the battery chemistry and solar panel.
- Include appropriate electrical protection and regulated power supplies.
- Verify motor driver ratings against motor requirements.
- Check controller and sensor logic voltage compatibility.
- Validate the complete circuit before powering the system.

The final wiring diagram must be reviewed before physical assembly.

## 6. Implementation Status

M.I.R.A.G.E. is currently developed as a digital twin with simulated measurements and robot behavior.

The diagrams document the proposed physical prototype. They do not imply that all electronic connections have already been assembled or tested.

As hardware development progresses, update this folder with the final component specifications, revised diagrams and validation evidence.

## 7. Folder Structure

```text
hardware/
└── diagrams/
    ├── README.md
    ├── mirage-mechanical-architecture.png
    ├── mirage-electronic-architecture.png
    ├── mirage-energy-management.png
└── README.md
```

Only add the `validated/` diagrams after the corresponding physical connections have actually been tested.

---

**M.I.R.A.G.E. - Mobile Intelligence for Rescue, Assistance & Guardian Exploration**

*Your companion in the unknown.*