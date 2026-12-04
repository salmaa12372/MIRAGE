# Hardware architecture

**Status: proposed design, not a validated build.**

The selected M.I.R.A.G.E. exterior design is a compact four-wheel rover with a sand-beige upper body, dark lower chassis, front camera, turquoise status lighting and integrated low-profile top surfaces.

## Main subsystems

1. Mobility: four driven wheels, motor drivers and a suitable chassis/suspension.
2. Energy: photovoltaic cells, a compatible solar charge controller, rechargeable battery, protection and regulated power rails.
3. Control: ESP32-class controller and, if required, a separate main computer.
4. Perception: camera and proximity/environmental sensors.
5. Positioning: GPS receiver for robot location; explorer location requires a separate carried device or wearable.
6. Human interface: speaker, status LEDs and web dashboard.

## Electrical safety notes

- Do not connect a solar panel directly to a battery without a suitable charge controller.
- Select the charge controller for the exact battery chemistry and panel voltage/current.
- Add appropriate fusing, reverse-polarity protection and regulated DC/DC converters.
- Check voltage compatibility and common-ground requirements for every module.
- Use a motor driver sized for motor stall current; do not power motors from controller GPIO pins.
- Have the final schematic reviewed before powering the prototype.

## Drawings

Place the final annotated wiring diagram in `hardware/diagrams/` and reference it from the website Technology page. The wiring image supplied separately by the project owner was not present in the uploaded ZIP, so it has not been copied into this folder.

Recommended filenames:
- `mirage-electronic-architecture.png`
- `mirage-power-flow.png`
- `mirage-robot-components.png`
