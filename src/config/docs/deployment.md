# Deployment Guide

## Requirements

- Node.js 20+
- Docker
- Kubernetes
- PostgreSQL
- Redis
- Kafka

---

# Local Development

Install dependencies:

npm install

Run development server:

npm run dev

---

# Build Application

npm run build

---

# Start Production Server

npm start

---

# Docker Deployment

## Build Image

docker build -t agentic-ai-platform .

## Run Container

docker run -p 3000:3000 agentic-ai-platform

---

# Kubernetes Deployment

Apply manifests:

kubectl apply -f k8s/

---

# Recommended Production Stack

- Kubernetes
- Prometheus
- Grafana
- Loki
- Vault
- Redis
- Kafka

---

# Environment Variables

Required variables:

OPEN_API_KEY
JWT_SECRET
BASE_URL
HOSPITAL_URL
PATIENT_URL

---

# Health Monitoring

Health endpoint:

GET /health

---

# Production Recommendations

- Enable HTTPS
- Enable autoscaling
- Configure backups
- Enable observability
- Enable centralized logging