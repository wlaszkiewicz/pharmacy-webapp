
# ELIXIR Apothecary

*Exclusive access to premium wellness.*

A full-stack luxury pharmacy platform, built with Spring Boot and React/TypeScript.


## Features

**Customer**
- Browse and search the drug catalog with animated cards, premium/natural badges, and expandable detail panels
- Add to cart ("Your Regimen"), adjust quantities, place orders
- Favorites list, view history, order history
- Profile management with wellness preferences (Health Focus, Delivery Frequency)
- Loyalty points system
- Responsive layout, works on mobile and desktop

**Admin**
- Full CRUD for drugs, users, and orders
- Dashboard with revenue stats and recent activity feed
- Role management, order status updates

**UI**
- Framer Motion animations throughout: staggered card entrances, hover lifts, tab transitions, spring-physics modals, an animated SVG eye that actually blinks


## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java, Spring Boot, Spring Security |
| Authentication | JWT |
| Database | H2 in-memory, seeded via `data.sql` |
| Frontend | React, TypeScript |
| Animations | Framer Motion |

---

## Project Structure

```
elixir/
├── backend/          # Spring Boot REST API
├── frontend/         # React/TypeScript client
└── docs/
    └── screenshots/
```

---

## Running Locally

**Backend:**
```bash
cd backend
./mvnw spring-boot:run
```
Runs on `http://localhost:8080`. Database seeds automatically on startup with five premium botanical products.

**Frontend:**
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`.

---

## Screenshots

<div align="center">

| Login | Home |
|:-----:|:----:|
| ![Login](docs/screenshots/main_login.png) | ![Home](docs/screenshots/main.png) |
 
| Catalog | Cart |
|:-------:|:----:|
| ![Drugs](docs/screenshots/drugs.png) | ![Cart](docs/screenshots/cart.png) |

<div align="center">
  <img src="docs/screenshots/winking_eye.gif" width="300" alt="Animated password eye toggle" />
  <p><em>Password visibility toggle, the eye blinks ;)</em></p>
</div>

</div>

---

## Known Limitations

- Favorites are stored in React state only and lost on refresh
- Password recovery shows a placeholder alert
- Drug list is hardcoded to page 0, size 10 with no pagination UI
