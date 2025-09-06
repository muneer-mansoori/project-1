# Monitoring Dashboard (Node.js + React + Kubernetes)

This project is a minimal **Monitoring Dashboard** platform.  
It demonstrates full-stack DevOps practices: backend, frontend, containerization, orchestration, and CI/CD readiness.

---

## 📌 Features

- **Backend (Node.js + Express)**
  - Provides `/metrics` (random simulated metrics), `/healthz`, and `/readyz`
  - Lightweight container (<100 MB)
  - Includes liveness and readiness probes for Kubernetes

- **Frontend (React + Vite + Recharts)**
  - Polls backend every 10s
  - Displays CPU %, latency, requests/min, uptime
  - Line charts for CPU and latency trends
  - Served via Nginx container (~20 MB)

- **Docker & Compose**
  - Multi-stage Dockerfiles for minimal image size
  - `docker-compose.yml` to run backend + frontend locally

- **Kubernetes (k3s/minikube/GKE)**
  - Namespace, Deployments, Services, NodePort exposure
  - Resource requests/limits
  - Liveness/Readiness probes
  - Organized in `deploy/k8s/`

- **Extensible CI/CD**
  - GitHub Actions workflow template included
  - Can be extended to build, push, and deploy automatically

---

## 🚀 Local Development (Docker Compose)

1. Clone repo and enter project directory
   ```bash
   cd monitoring-dashboard-node
   ```

2. Start services
   ```bash
   docker compose up --build
   ```

3. Access the dashboard:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:8080/metrics](http://localhost:8080/metrics)

---

## ☸ Kubernetes Deployment

### 1. Build & Push Images
Update image names in the Kubernetes manifests (`deploy/k8s/*.yaml`).  
Example using Docker Hub:

```bash
docker build -t <dockerhub-username>/md-backend:latest ./backend
docker build -t <dockerhub-username>/md-frontend:latest ./frontend

docker push <dockerhub-username>/md-backend:latest
docker push <dockerhub-username>/md-frontend:latest
```

### 2. Apply Manifests
```bash
kubectl apply -k deploy/k8s
```

This will create:
- Namespace `monitoring-dashboard`
- Backend Deployment + Service (ClusterIP)
- Frontend Deployment + Service (NodePort: 30080)

### 3. Access Frontend
- **k3s/minikube**: `http://<node-ip>:30080`
- Or port-forward:
  ```bash
  kubectl port-forward svc/frontend -n monitoring-dashboard 30080:80
  ```
  Open [http://localhost:30080](http://localhost:30080)

---

## 📂 Project Structure

```
monitoring-dashboard-node/
├─ backend/                 # Node.js Express backend
│  ├─ server.js
│  ├─ package.json
│  ├─ Dockerfile
├─ frontend/                # React + Vite frontend
│  ├─ src/
│  ├─ Dockerfile
│  ├─ package.json
├─ deploy/k8s/              # Kubernetes manifests
│  ├─ namespace.yaml
│  ├─ backend-deploy.yaml
│  ├─ backend-svc.yaml
│  ├─ frontend-deploy.yaml
│  ├─ frontend-svc-nodeport.yaml
│  └─ kustomization.yaml
├─ docker-compose.yml
├─ README.md
```

---

## 🔍 Endpoints

- **Backend**
  - `/metrics` → JSON metrics
  - `/healthz` → Liveness probe
  - `/readyz` → Readiness probe

- **Frontend**
  - `/` → Dashboard UI
  - Polls backend every 10 seconds

---

## 🛠️ CI/CD (Optional)

A GitHub Actions workflow (`.github/workflows/ci.yml`) can be extended to:
- Run backend/frontend lint & tests
- Build and push Docker images to GHCR or Docker Hub
- Deploy to a Kubernetes cluster (`kubectl apply`)

Secrets needed:
- `REGISTRY_USER` / `REGISTRY_PASSWORD`
- `KUBECONFIG_B64` (base64 of kubeconfig for cluster access)

---

## 📦 Resource Management

Each Deployment specifies:
- **Requests:** 100m CPU, 128Mi Memory
- **Limits:** 300m CPU, 256Mi Memory

This ensures:
- Pods have guaranteed minimal resources
- Avoids resource starvation in multi-tenant clusters

---

## 🔮 Possible Extensions

- Add Prometheus metrics endpoint (`/metrics` in Prometheus format)
- Configure a Prometheus + Grafana stack in Kubernetes
- Add authentication (JWT/OAuth) to backend
- Deploy with Ingress instead of NodePort

---

## ✅ Summary

This project is a **lightweight, production-ready demonstration** of:
- Node.js backend with metrics
- React frontend dashboard
- Containerization
- Kubernetes deployment with probes/resources
- CI/CD readiness

Perfect for showcasing **DevOps & Cloud Engineering** skills.
