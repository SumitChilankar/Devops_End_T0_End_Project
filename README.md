User → Ingress → Frontend → Backend → Database
                  ↓
            Prometheus → Grafana
                  
Git → Jenkins → Docker → Kubernetes


A complete pipeline that:

Pulls code from Git

Builds Docker image

Pushes to registry

Deploys to Kubernetes

Monitors with Prometheus & Grafana