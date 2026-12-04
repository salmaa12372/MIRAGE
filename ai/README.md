# AI and vision module

**Status: concept and integration plan only. No trained model is included.**

## Intended role

The proposed vision module may analyse camera frames to support:
- visual obstacle awareness;
- identification of image patterns that may be consistent with optical mirages;
- optional animal-presence warnings, subject to dataset quality and validation.

## Mirage Detection concept

A possible pipeline:

1. Capture a camera frame and record timestamp and camera metadata.
2. Collect environmental context such as ambient temperature and humidity when available.
3. Apply image-quality checks.
4. Run a future, validated computer-vision model.
5. Return a confidence score and an explanatory status.
6. Show a cautious warning in the dashboard when evidence is uncertain.

A visual model cannot prove that apparent water is real or false from one image in all conditions. The feature must be described as experimental assistance, not guaranteed mirage detection.

## Future interface contract

A future inference service could return:

```json
{
  "feature": "mirage_assistance",
  "status": "possible_visual_distortion",
  "confidence": 0.0,
  "message": "Possible optical distortion. Verify the location using other sources."
}
```

The example is a schema illustration, not a real model result. No inference endpoint is implemented.
