<div align="center">

# ELIXIR Apothecary ⋆˙⟡

*Exclusive access to premium wellness.*

A full-stack luxury pharmacy platform, **styled as a high-end wellness apothecary** that is, upon closer inspection, a scam. Developed as a final project for the Network Technologies course at Wrocław University of Science and Technology.

[![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://www.java.com)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)](https://jwt.io/)

</div>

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


## Project Structure

```
elixir/
├── backend/
│   └── src/main/java/org/example/pharmacy/
│       ├── controller/      # REST controllers + DTOs + JWT filter
│       ├── service/         # Business logic layer
│       ├── infrastructure/
│       │   ├── entity/      # JPA entities
│       │   └── repository/  # Spring Data repositories
│       └── exceptions/      # Global exception handling
├── frontend/
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── pages/           # Screen-level components
│       ├── services/        # API service layer
│       └── types/           # TypeScript type definitions
└── docs/
└── screenshots/
```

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


## Screenshots

| Login | Home |
|:-----:|:----:|
| ![Login](docs/screenshots/main_login.png) | ![Home](docs/screenshots/main.png) |

| Catalog | Cart |
|:-------:|:----:|
| ![Drugs](docs/screenshots/drugs.png) | ![Cart](docs/screenshots/cart.png) |

<div align="center">
  <img src="docs/screenshots/winking_eye.gif" width="300" alt="Animated password eye toggle" />
  <p><em>Password visibility toggle — the eye blinks ;)</em></p>
</div>

## Known Limitations

- Favorites are stored in React state only and lost on refresh
- Password recovery shows a placeholder alert
- Drug list is hardcoded to page 0, size 10 with no pagination UI
