# Kubernetes & Istio Architecture Guide

This guide explains every manifest in your `k8s/` directory and how they work together to create a seamless Canary deployment.

---

## 1. Master Architecture Diagram

![Istio Canary Architecture](/Users/umeshpoojari/.gemini/antigravity/brain/3c01e0cd-9dec-4c7c-a33e-817addea49d9/istio_canary_architecture_1775639577563.png)

---

## 2. File Breakdowns

### [base-deployment.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/base-deployment.yaml) & [canary-deployment.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/canary-deployment.yaml)
- **Role**: These files actually run your code as containers.
- **Key Detail**: We use two separate deployments so we can scale them independently. For example, you can have 10 stable pods and 1 canary pod.
- **Label**: `version: v1` or `version: v2` is used by Istio to differentiate between the two versions.

### [service.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/service.yaml)
- **Role**: This is a standard Kubernetes Service.
- **Key Detail**: It uses `selector: app: sample-app`, which matches **both** V1 and V2 pods. This acts as the internal "backbone" that DNS looks for.

### [istio-gateway.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/istio-gateway.yaml)
- **Role**: Opens the ingress port (80) on the cluster edge.
- **Analogy**: It's the physical front door of the building.

### [istio-destinationrule.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/istio-destinationrule.yaml)
- **Role**: This tells Istio "Hey, all pods labeled `version: v1` should be grouped into a subset called `v1`." 
- **Analogy**: It's like putting name tags on your pods so the VirtualService knows which is which.

### [istio-virtualservice.yaml](file:///Volumes/user-data/Workspace/project/k8s-update/k8s/istio-virtualservice.yaml)
- **Role**: The routing engine.
- **Analogy**: It's the traffic controller who stands at the door and says "50% of people go to Room 1 (subset v1) and 50% go to Room 2 (subset v2)."

---

## 3. How they connect (The "Glue")

These files connect using **Labels** and **Selectors**. If you change a label in one file without updating the others, the traffic flow will break.

| Glue Level | Selector | Connector |
| :--- | :--- | :--- |
| **Tier 1** | `app: sample-app` | Connects **Service** to **Deployments**. |
| **Tier 2** | `version: v1/v2` | Connects **DestinationRule** to **Deployments**. |
| **Tier 3** | `subset: v1/v2` | Connects **VirtualService** to **DestinationRule**. |
| **Tier 4** | `gateways: sample-app-gateway` | Connects **VirtualService** to the **Gateway**. |
