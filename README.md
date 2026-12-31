# Notch Community

Notch Community is an offline, browser-based display ruler and general measurement aid, adapted from the Notch web prototype. It emphasizes manual calibration, accessible controls, and local-only operation.

## Features

- Calibrate a physical reference length against your screen using a ruler.
- Preview an adjustable length in millimetres.
- Store or reset the calibration on your device.
- Run without accounts, external services, dependencies, or network requests.

Notch Community is a standalone open-source project focused solely on general display calibration and measurement.

## Run

Open `index.html` in a modern browser. A local server is optional, for example:

```sh
python3 -m http.server 8000
```

Then open the local address shown by the server.

## Tests

```sh
node tests/gauge.test.js
```

## Measurement limitations

Screen calibration depends on the device, browser zoom and display settings. Calibrate again whenever these change. This is a prototype, not a certified measuring instrument. Physical-device accuracy has not been validated. Use a real ruler or caliper for critical work.

## Contributing

Genuine accessibility, calibration, responsive-layout, and documentation improvements are welcome. Please describe the problem you tested, the device/browser, and the observed result. Do not include private credentials, personal data, or unauthorized access material in issue reports.

## License

GNU GPL version 3 only. See LICENSE. Commercial use is permitted under its terms. The license applies to the files in this repository.
