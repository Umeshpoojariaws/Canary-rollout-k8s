# Production Canary Rollout Guide

This guide outlines the path from a manual Kubernetes test lab to a fully automated, production-grade Canary rollout system.

---

## 1. Autoscaling with HPA (Horizontal Pod Autoscaler)

In production, your traffic is dynamic. You need your pods to scale up when users arrive and scale down when they leave.

### Why use HPA with Canary?
When you shift 10% of traffic to a Canary, you don't necessarily need 10 pods. But if that 10% happens to be 1 million users, your Canary pods must be able to scale independently of the Stable version.

### Configured Sample
See [hpa-config.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/hpa-config.yaml) in your workspace.
- **Stable HPA**: Scales `sample-app-v1` between 2 to 10 replicas based on 70% CPU usage.
- **Canary HPA**: Scales `sample-app-canary` between 1 to 5 replicas.

> [!TIP]
> **Advanced Metrics**: In a real production setup, use **Istio metrics** (like Request Per Second or Latency) rather than just CPU. This ensures you scale based on actual user load.

---

## 2. CI/CD Pipeline (GitHub Actions)

Automation is the key to reducing human error. A typical production workflow looks like this:

### Step 1: Automated Testing (CI)
Before a container is even built, run unit tests. If they fail, the pipeline stops.

### Step 2: Build & Push
The pipeline builds your new version (`v2`) and labels it with the unique Git Commit Hash (e.g., `sample-app:a1b2c3d`).

### Step 3: Deploy to Canary Subset
Apply the new image ONLY to the `canary-deployment.yaml`.
```bash
kubectl apply -f k8s/canary-deployment.yaml
```

### Step 4: Automated Canary Validation
Before shifting traffic, the pipeline runs a "Smoke Test" against the `/v2` endpoint:
- Does it return `200 OK`?
- Is the latency under 100ms?
- If **FAIL**, run `kubectl rollout undo` automatically.

### Step 5: Progressive Traffic Shift
Update the Istio `VirtualService` weights incrementally:
- **10%** -> Wait 5 mins -> Check Error Rates (Prometheus)
- **50%** -> Wait 10 mins -> Check Performance
- **100%** -> Promote to Stable.

> [!IMPORTANT]
> **Manual Intervention**: I recommend a "Manual Approval" gate in GitHub Actions before the 100% cutover. This allows a human to check the Grafana dashboards one last time.

---

## 3. The "Self-Healing" Future (GitOps)

Manually updating YAML files in GitHub Actions is a good start, but for true "High Availability" production, you should use **Progressive Delivery** tools.

### Recommended Tools:
1.  **Argo Rollouts**: A Kubernetes controller that replaces the standard Deployment. It can automatically run Canary analysis and roll back if metrics (like 404 error rates) spike.
2.  **Istio + Flagger**: Flagger use Istio's traffic splitting to automatically promote a Canary based on a "Web Hook" or "Metric" result. No human action required!

### Monitoring is the Glue
You cannot have a safe Canary rollout without **Observability**. You must have Prometheus/Grafana monitoring:
- **Success Rate**: Is v2 failing more than v1?
- **P99 Latency**: Is v2 slower than v1?

---

## Conclusion
By combining **HPA** for resource management, **GitHub Actions** for lifecycle automation, and **Istio** for traffic control, you have a modern, world-class deployment strategy.

**Next Step**: Try applying the [hpa-config.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/hpa-config.yaml) to your cluster to see the horizontal scale target created!
