#!/bin/zsh

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo "${BLUE}Building Docker images...${NC}"
cd app/v1 && docker build -t sample-app:v1 . && cd ../..
cd app/v2 && docker build -t sample-app:v2 . && cd ../..

echo "${BLUE}Deploying Base (v1) and Service...${NC}"
kubectl apply -f k8s/base-deployment.yaml
kubectl apply -f k8s/service.yaml

echo "${GREEN}Initial Deployment Complete!${NC}"
echo "Run 'kubectl get pods' to see the 4 pods running v1."
echo ""
echo "${BLUE}Now, let's deploy the Canary (v2)...${NC}"
kubectl apply -f k8s/canary-deployment.yaml

echo "${GREEN}Canary (v2) Deployed!${NC}"
echo "Total Pods: 5 (4 v1, 1 v2). Traffic split: 80/20."
echo ""
echo "${BLUE}To test the traffic distribution, run:${NC}"
echo 'while sleep 0.5; do curl -s localhost | grep version; done'
