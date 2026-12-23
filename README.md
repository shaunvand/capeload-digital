# Cape Load Digital website redesign

Preview: https://shaunvand.github.io/capeload-digital/

A static rebuild of capeload.co.za: 190 pages at the same addresses as the current site.

## Motion

- **Opening:** a ":(" error screen repairs itself. Real elevation data builds Table Mountain in 3D and the page changes from blue (broken) to orange (sorted).
- **How it works:** scrolling repairs a crashed laptop in four steps.
- **Services:** 12 animated scenes, one for each service.
- **Gaming PCs:** a 3D PC that assembles as you scroll, with three example builds.
- **Studio:** a playable 16-step beat maker.
- **Business:** a till that prints a receipt and a night-vision camera that follows the pointer.
- **Service areas:** a 3D map with a suburb finder for all 169 areas.
- **Request form:** the face starts to smile as the form fills in, then opens WhatsApp with the message written.

Visitors who turn on reduced motion get a still version. Browsers without WebGL get images instead of 3D.

## Build

```
npm install
python build.py          # preview in docs/, hidden from search engines
python build.py --live   # production in dist/, for www.capeload.co.za
```

Edit content in `build.py`, styles in `src/css/site.css`, and behavior in `src/js/`.

## Before launch

- Connect the request form to the booking system if bookings must also be saved, as on the current site.
- Add the analytics tag. It's left out so that the preview doesn't affect real statistics.
- Confirm the three customer reviews and the response-time claims.

Photo, elevation, and map credits are on the credits page.
