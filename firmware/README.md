# Firmware

**Status: hardware-independent planning scaffold. No board-specific firmware has been tested.**

The intended firmware target is an ESP32-class controller for sensor acquisition, communication and selected low-level control tasks. A separate main computer/controller may be needed for higher-level navigation or vision, depending on the final hardware selection.

## Planned responsibilities

- Read supported environmental sensors.
- Read battery/solar monitoring hardware through suitable interfaces.
- Collect robot status and position when a GPS module is installed.
- Publish telemetry using the shared contract in `../docs/MESSAGE_FORMAT.md`.
- Receive safe, authenticated movement commands in a future implementation.
- Stop motors on communication loss or emergency-stop input, once the motor driver and safety circuit are designed.

## Before implementing

Confirm exact board model, pinout, sensor voltage levels, motor driver, battery chemistry, charging controller and power regulation. Never connect motors or a solar panel directly to ESP32 GPIO pins.
