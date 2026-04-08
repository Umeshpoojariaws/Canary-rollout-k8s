#!/bin/zsh

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check for Istio
if ! kubectl get namespaces istio-system > /dev/null 2>&1; then
    echo "${RED}Error: Istio is not installed! Please install it first.${NC}"
    echo "Try: istioctl install --set profile=demo -y"
    exit 1
fi

echo "${BLUE}Enabling Istio Injection for 'default' namespace...${NC}"
kubectl label namespace default istio-injection=enabled --overwrite

echo "${BLUE}Building Docker images...${NC}"
cd app/v1 && docker build -t sample-app:v1 . && cd ../..
cd app/v2 && docker build -t sample-app:v2 . && cd ../..

echo "${BLUE}Deploying K8s Resources...${NC}"
kubectl apply -f k8s/base-deployment.yaml
kubectl apply -f k8s/canary-deployment.yaml
kubectl apply -f k8s/service.yaml

echo "${BLUE}Deploying Istio Components...${NC}"
kubectl apply -f k8s/istio-gateway.yaml
kubectl apply -f k8s/istio-destinationrule.yaml
kubectl apply -f k8s/istio-virtualservice.yaml

echo "${GREEN}Istio Canary Setup Complete!${NC}"
echo "Traffic is now split 90% (v1) and 10% (v2) regardless of pod counts."
echo ""
echo "${BLUE}To find the Ingress Gateway URL, run:${NC}"
echo 'export INGRESS_HOST=$(kubectl -n istio-system get service istio-ingressgateway -o jsonpath="{.status.loadBalancer.ingress[0].ip}")'
echo 'export INGRESS_PORT=$(kubectl -n istio-system get service istio-ingressgateway -o jsonpath="{.spec.ports[?(@.name==\"http2\")].port}")'
echo 'echo "http://$INGRESS_HOST:$INGRESS_PORT"'
echo ""
echo "${BLUE}Test with:${NC}"
echo 'while sleep 0.2; do curl -s "http://$INGRESS_HOST:$INGRESS_PORT" | grep version; done'
