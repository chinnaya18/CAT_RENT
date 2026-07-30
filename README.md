# CATRENT — AI Powered Smart Rental Asset Tracking Platform

CATRENT is an enterprise-grade AI-powered smart rental asset tracking and management platform designed for Caterpillar equipment dealers, rental customers, and CAT administrators.

## System Architecture

- **Backend**: Java 21, Spring Boot 3.2, Spring Security, JWT Authentication, Spring Data JPA, Hibernate, Maven.
- **Frontend**: React 18, TypeScript, Tailwind CSS, React Router, Axios, React Leaflet (OpenStreetMap), Recharts, Lucide Icons.
- **Database**: MySQL 8.x
- **AI Integration**: Google Gemini API (Service integration skeleton)
- **QR Operations**: ZXing Library (Generation & scanning skeleton)

## Project Layout

```
CAT_RENT/
├── database/
│   └── schema.sql                # Complete MySQL DDL & Seed Data
├── backend/
│   ├── pom.xml                   # Spring Boot 3 & Maven dependencies
│   └── src/main/
│       ├── java/com/catrent/
│       │   ├── config/           # Security, CORS, OpenAPI, Gemini configs
│       │   ├── constants/        # System wide constants
│       │   ├── controller/       # REST Controllers for all 11 modules
│       │   ├── dto/              # Request & Response Data Transfer Objects
│       │   ├── entity/           # 17 JPA Entities
│       │   ├── enums/            # RoleName, Statuses, Log types
│       │   ├── exception/        # Global Exception Handler & Custom Errors
│       │   ├── mapper/           # DTO - Entity Mappers
│       │   ├── repository/       # 17 Spring Data JPA Repositories
│       │   ├── security/         # JWT Token Provider, Filters & Services
│       │   ├── service/          # Service Interfaces & Implementations
│       │   └── util/             # Security & QR Code utilities
│       └── resources/
│           ├── application.yml   # Main Application Configuration
│           └── application-dev.yml # Dev Profile Configuration
└── frontend/
    ├── package.json              # React, TypeScript, Tailwind, Leaflet, Recharts
    ├── vite.config.ts
    ├── tailwind.config.js        # CAT Brand Design Palette (#FFCD00 / #1A1A1A)
    └── src/
        ├── assets/
        ├── components/           # Reusable UI components, Leaflet Map & QR Modals
        ├── context/              # AuthContext & State
        ├── hooks/                # Custom React Hooks
        ├── layouts/              # Customer, CAT Admin, Dealer & Auth Layouts
        ├── pages/                # Auth, Dashboards, Equipment, Rentals, AI, Maps...
        ├── routes/               # Central Router with Role-based Guards
        ├── services/             # Axios API Services
        ├── types/                # TypeScript Interfaces
        └── utils/                # Formatters & Constants
```

## User Roles

1. **CAT Admin** (`ROLE_CAT_ADMIN`): Full fleet management, analytics, system audit, global recommendations.
2. **Dealer** (`ROLE_DEALER`): Equipment availability, dealer-specific inventory, maintenance logs, site allocation.
3. **Customer** (`ROLE_CUSTOMER`): Equipment booking, telemetry monitoring, fuel logs, rental summaries, AI support.

## Getting Started

### Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Database Setup
Execute `database/schema.sql` on your MySQL server instance.
