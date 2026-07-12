# 🛠️ Technical Requirements Document (TRD)
## EcomX — Full-Stack E-Commerce Platform

**Version:** 1.0.0  
**Date:** May 2026  
**Status:** Draft  
**Owner:** Engineering Team

---

## 1. Tech Stack Overview

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                        │
│         Next.js 14 (App Router) + TypeScript           │
│         Tailwind CSS + Shadcn/UI + Framer Motion       │
├─────────────────────────────────────────────────────────┤
│                      API LAYER                          │
│          Node.js + Express.js / Next.js API Routes     │
│                  REST + WebSocket                       │
├─────────────────────────────────────────────────────────┤
│                    SERVICE LAYER                        │
│   Auth | Product | Order | Payment | Notification      │
│              Search | Recommendation AI                 │
├─────────────────────────────────────────────────────────┤
│                   DATABASE LAYER                        │
│    PostgreSQL (Primary) | Redis (Cache) | MongoDB       │
│    (Reviews/Logs) | Elasticsearch (Search)              │
├─────────────────────────────────────────────────────────┤
│                 INFRASTRUCTURE LAYER                    │
│   AWS (EC2/ECS) | S3 | CloudFront | RDS | ElastiCache  │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Frontend Architecture

### 2.1 Framework
- **Next.js 14** with App Router
- **TypeScript** — strict mode enabled
- **Rendering Strategy:**
  - SSG — Homepage, Category pages, Blog
  - SSR — Product listing, Search results
  - CSR — Dashboard, Cart, Account

### 2.2 State Management
```
Global State: Zustand
Server State: TanStack Query (React Query)
Form State: React Hook Form + Zod validation
```

### 2.3 UI Component Library
```
Base: Shadcn/UI
Styling: Tailwind CSS
Animation: Framer Motion
Icons: Lucide React
Image: Next.js Image (with lazy loading)
Charts: Recharts (seller dashboard)
```

### 2.4 Key Frontend Modules

| Module | Technology | Notes |
|--------|-----------|-------|
| Product Gallery | Custom Swiper | Touch support |
| Search | Debounced Input + Algolia | 300ms delay |
| Payment UI | Razorpay SDK | PCI compliant |
| Maps (Delivery) | Google Maps API | Address autocomplete |
| Real-time Tracking | Socket.io Client | Order status |
| PWA | next-pwa | Offline support |

---

## 3. Backend Architecture

### 3.1 API Design
- **Architecture:** RESTful API + WebSockets
- **Base URL:** `https://api.ecomx.in/v1`
- **Authentication:** JWT (Access Token 15min) + Refresh Token (7 days)
- **Rate Limiting:** 100 req/min per IP, 1000 req/min per authenticated user
- **Versioning:** URI-based (`/v1/`, `/v2/`)

### 3.2 Microservices Breakdown

```
services/
├── auth-service/          # JWT, OAuth, OTP
├── user-service/          # Profile, Address
├── product-service/       # Catalog, Inventory
├── order-service/         # Cart, Checkout, Orders
├── payment-service/       # Razorpay, Refunds
├── notification-service/  # Email, SMS, Push
├── search-service/        # Elasticsearch wrapper
├── recommendation-service/ # AI/ML engine
├── seller-service/        # Vendor management
└── admin-service/         # Platform controls
```

### 3.3 API Endpoints Reference

#### Auth APIs
```http
POST   /v1/auth/register
POST   /v1/auth/login
POST   /v1/auth/logout
POST   /v1/auth/refresh-token
POST   /v1/auth/send-otp
POST   /v1/auth/verify-otp
GET    /v1/auth/google/callback
```

#### Product APIs
```http
GET    /v1/products                  # List with filters
GET    /v1/products/:id              # Detail
POST   /v1/products                  # Create (Seller)
PUT    /v1/products/:id              # Update (Seller)
DELETE /v1/products/:id              # Delete (Seller)
GET    /v1/products/search?q=        # Search
GET    /v1/products/:id/reviews      # Reviews
POST   /v1/products/:id/reviews      # Add Review
```

#### Order APIs
```http
GET    /v1/cart                      # Get cart
POST   /v1/cart/items                # Add item
PUT    /v1/cart/items/:id            # Update qty
DELETE /v1/cart/items/:id            # Remove item
POST   /v1/orders                    # Place order
GET    /v1/orders                    # Order history
GET    /v1/orders/:id                # Order detail
PUT    /v1/orders/:id/cancel         # Cancel order
POST   /v1/orders/:id/return         # Return request
```

#### Payment APIs
```http
POST   /v1/payments/initiate         # Create payment order
POST   /v1/payments/verify           # Verify signature
POST   /v1/payments/refund           # Initiate refund
GET    /v1/payments/:id/status       # Payment status
```

---

## 4. Authentication & Security

### 4.1 Auth Flow
```
User Login → Validate Credentials → Issue JWT (15min) 
+ Refresh Token (httpOnly Cookie, 7 days)
→ Access protected routes with Bearer token
→ On expiry → /auth/refresh-token → New JWT
```

### 4.2 Security Measures

| Measure | Implementation |
|---------|----------------|
| Password Hashing | bcrypt (salt rounds: 12) |
| SQL Injection | Parameterized queries (Prisma ORM) |
| XSS Prevention | DOMPurify + CSP headers |
| CSRF | SameSite cookies + CSRF tokens |
| Rate Limiting | express-rate-limit + Redis |
| HTTPS | TLS 1.3 enforced |
| Secrets | AWS Secrets Manager |
| Input Validation | Zod (frontend) + Joi (backend) |
| File Upload | MIME type check + virus scan |

---

## 5. Third-Party Integrations

| Service | Provider | Purpose |
|---------|----------|---------|
| Payment Gateway | Razorpay | UPI, Card, NetBanking |
| SMS | Twilio / MSG91 | OTP, Alerts |
| Email | AWS SES / SendGrid | Transactional emails |
| Push Notifications | Firebase FCM | Mobile/Web push |
| Search | Algolia / Elasticsearch | Product search |
| CDN | AWS CloudFront | Static assets |
| Object Storage | AWS S3 | Product images |
| Maps | Google Maps API | Address, Delivery |
| Analytics | Mixpanel + GA4 | User behavior |
| Error Tracking | Sentry | Bug monitoring |
| Logging | Datadog / ELK Stack | Centralized logs |

---

## 6. Performance Requirements

### 6.1 API Performance
- P50 response time: < 100ms
- P95 response time: < 300ms
- P99 response time: < 1000ms

### 6.2 Frontend Performance
- Lighthouse Score: ≥ 90 (all categories)
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

### 6.3 Caching Strategy
```
Browser Cache     → Static assets (1 year)
CDN Cache         → Product images (30 days)
Redis Cache       → Product data (5 min TTL)
Redis Cache       → User session (15 min TTL)
Redis Cache       → Search results (2 min TTL)
Database          → Query result caching (Prisma)
```

---

## 7. DevOps & Infrastructure

### 7.1 CI/CD Pipeline
```
GitHub Push → GitHub Actions CI
→ Lint + Type Check + Tests
→ Docker Build
→ Push to ECR
→ Deploy to ECS (Staging)
→ Smoke Tests
→ Manual Approval → Deploy to Production
```

### 7.2 Environment Setup
```
.env.local        → Local development
.env.staging      → Staging environment
.env.production   → Production (AWS Secrets)
```

### 7.3 Monitoring
- **Uptime:** AWS CloudWatch + Pingdom
- **Errors:** Sentry (real-time alerts)
- **Logs:** Datadog centralized logging
- **Metrics:** Grafana dashboards

---

## 8. Testing Strategy

| Type | Tool | Coverage Target |
|------|------|----------------|
| Unit Tests | Jest + React Testing Library | 80% |
| Integration Tests | Supertest | Critical APIs |
| E2E Tests | Playwright | Key user flows |
| Performance | k6 load testing | Before release |
| Security | OWASP ZAP | Monthly scans |

---

*Document Owner: Lead Engineer*  
*Last Updated: May 2026*
