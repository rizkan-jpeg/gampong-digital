# Gampong Digital — Village Information Portal

A village information portal (in Bahasa Indonesia) for **Gampong Meulu Indah**, a fictional village in Aceh. It is a concept project built for my web development portfolio. All names and figures are synthetic, and it is **not an official government website**.

![Screenshot](docs/desktop-01-home.png)

**Live demo:** [https://rizkan-jpeg.github.io/gampong-digital/](https://rizkan-jpeg.github.io/gampong-digital/)

## Features

- Village profile, population statistics with animated charts (synthetic data)
- News with article modal, MSME (UMKM) directory with category filter, upcoming agenda
- Simulated letter requests: validated form, ticket number, request tracking (`localStorage`)
- Warns users not to enter real ID numbers (NIK); no personal data is collected or sent
- Responsive, accessible (focus states, reduced motion), Acehnese-inspired geometric motif

| Feature | Mobile |
|---|---|
| ![desktop-03-layanan](docs/desktop-03-layanan.png) | <img src="docs/mobile-01-home.png" width="240" alt="Mobile view"> |

## Tech stack

HTML · CSS · vanilla JavaScript · Google Fonts (Bricolage Grotesque, Plus Jakarta Sans). There is no framework, no build step and no backend.

## Run locally

```bash
git clone https://github.com/rizkan-jpeg/gampong-digital.git
cd gampong-digital
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works.

## Notes

- Concept / portfolio project. The brand, people and data are fictional.
- Built with the help of an AI coding assistant. I set the direction, then reviewed and tested the result.

## Photo credits

Photos from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license), loaded from the Unsplash CDN:
Sandy Zebua · Mujib · Muradi · Tegar Rynaldi · Ahmad Hasan Hariri · nisfal desmianda · Farida Tania · Robbi · Hugo Kruip · Damar Handyanjaya · Umar ben

## License

Code: MIT. Photos remain under the Unsplash License.
