# Kubernetes Deployment Strategies Comparison

This document provides a technical comparison of the three most common deployment strategies used in production-grade Kubernetes environments.

| Strategy | Speed | Risk | Resource Cost | Rollback | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Rolling Update** (Default) | Medium | Medium | Low | Fast | General application updates where temporary mixed versions are okay. |
| **Blue-Green** | Fast (on swap) | Low | High (2x) | Instant | Critical applications where zero downtime and immediate rollback are essential. |
| **Canary** | Slow (gradual) | Lowest | Low-Medium | Easy | New, high-risk features, data schema changes, and A/B performance testing. |

---

## 1. Rolling Update (K8s Default)
In a **Rolling Update**, Kubernetes replaces old pods with new ones incrementally. It ensures that some pods are always available to handle traffic.

- **How it works**: Pods are replaced one by one (or in batches) using `maxUnavailable` and `maxSurge` parameters.
- **Pros**: Zero-downtime, very resource-efficient.
- **Cons**: Both new and old versions exist simultaneously for a short period. This can cause issues with stateful applications or non-backward compatible database changes.

## 2. Blue-Green Deployment
In **Blue-Green**, two identical environments (Blue = Current, Green = New) are maintained. Traffic is switched over from Blue to Green all at once.

- **How it works**: You deploy the new version to the **Green** environment while the **Blue** version continues to serve traffic. Once Green is validated, you update the Service or Ingress to point to Green.
- **Pros**: Instant swap, immediate rollback (just switch back), no version conflict for users.
- **Cons**: Extremely expensive (requires doubling infrastructure resources during the deployment).

## 3. Canary Deployment
In **Canary**, a small subset of traffic is routed to the new version (the "Canary"). Once the Canary is confirmed stable, the rest of the traffic is gradually migrated.

- **How it works**: 
    1. Deploy a small "Canary" deployment.
    2. Use a shared Service or Ingress to route a small percentage (e.g., 5-10%) of traffic to it.
    3. Monitor performance and error rates.
    4. Gradually scale up the Canary deployment and scale down the old one.
- **Pros**: Best for testing "real" users' reactions and system stability under load without impacting the majority.
- **Cons**: Complex to manage (requires precise monitoring and traffic orchestration like Istio, Argo Rollouts, or Service-based weightage).

---

## Technical Summary

> [!TIP]
> Use **Rolling Updates** for daily bug fixes. Use **Canary** for major feature launches. Use **Blue-Green** for high-availability legacy systems.
