# Monitoring
 
Production is monitored via Prometheus and visualised in Grafana. Alerts are sent to Mattermost.
 
**Grafana dashboard:** [grafana.cc.k3s.chas-lab.dev](https://grafana.cc.k3s.chas-lab.dev)
 
---
 
## Dashboard
 
The Grafana dashboard shows four panels for the production backend:
 
| Panel | Metric | Description |
|-------|--------|-------------|
| Backend up | `up` | Shows number of backend pods up - green if at least one pod is running |
| Memory usage | `process_resident_memory_bytes` | Resident memory in bytes |
| Event loop lag | `nodejs_eventloop_lag_seconds` | How long requests wait in the event loop |
| CPU usage | `process_cpu_seconds_total` | CPU usage as a percentage |
 
---
 
## Alerts
 
Alerts fire to Mattermost when the following conditions are met:
 
| Alert | Condition | Severity | Delay |
|-------|-----------|----------|-------|
| `BackendDown` | Prometheus can't scrape the backend | critical | 1m |
| `BackendPodDown` | Fewer than 3 pods are running | warning | 3m |
| `HighMemory` | Memory exceeds 150 MB | warning | 5m |
| `HighEventLoopLag` | Event loop lag exceeds 0.5s | warning | 2m |
 
Note: `critical` alerts suppress `warning` alerts for the same namespace (inhibition rules).
 
---
 
## Triggering alerts manually (demo)
 
Scale down the backend to trigger `BackendPodDown`:
 
```bash
kubectl scale deployment main-14-olives-backend -n doe25-group-14 --replicas=2
# wait 3 minutes → BackendPodDown fires in Mattermost
kubectl scale deployment main-14-olives-backend -n doe25-group-14 --replicas=3
```
 
Scale down to 0 to trigger `BackendDown`:
 
```bash
kubectl scale deployment main-14-olives-backend -n doe25-group-14 --replicas=0
# wait 1 minute → BackendDown fires
kubectl scale deployment main-14-olives-backend -n doe25-group-14 --replicas=3
```
 
---
 
## Stack
 
- **Prometheus** - scrapes `/metrics` from the backend via a `ServiceMonitor`
- **Grafana** - visualises metrics via a `ConfigMap` with `grafana_dashboard: "1"`
- **Alertmanager** - routes alerts to Mattermost (cluster-wide, managed by ops)
- **prom-client** - exposes default Node.js metrics from the backend
Monitoring only applies to the `main` (production) environment.
