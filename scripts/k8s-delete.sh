#!/bin/bash

set -e

echo $KUBECONFIG_B64 | base64 -d > /kubeconfig && export KUBECONFIG=/kubeconfig
kubectl config view 
kubectl get nodes


if [ "$CI_COMMIT_REF_NAME" = "$CI_DEFAULT_BRANCH" ]; then
    export STACK_NAME="main-${CI_PROJECT_NAME}"
else 
    export STACK_NAME="mr-${CI_PROJECT_NAME}-${CI_COMMIT_REF_SLUG}"
fi
export FRONTEND_IMAGE="${CI_REGISTRY_IMAGE}/frontend:${CI_COMMIT_SHORT_SHA}"
export BACKEND_IMAGE="${CI_REGISTRY_IMAGE}/backend:${CI_COMMIT_SHORT_SHA}"

cd k8s
kubectl delete ingress ${STACK_NAME}-ingress --ignore-not-found -n "${KUBE_NS}" 

cd backend
envsubst '${STACK_NAME}' < service.yaml | kubectl delete -n "${KUBE_NS}" -f -
envsubst '${STACK_NAME} ${BACKEND_IMAGE} ${REPLICAS} ${DATABASE_URL} ${AUTH0_DOMAIN} ${AUTH0_AUDIENCE} ${APP_HOST}' \
    < deployment.yaml | kubectl delete -n "${KUBE_NS}" -f -

cd ../frontend
envsubst '${STACK_NAME}' < service.yaml | kubectl delete -n "${KUBE_NS}" -f -
envsubst '${STACK_NAME} ${FRONTEND_IMAGE} ${REPLICAS}' < deployment.yaml | kubectl delete -n "${KUBE_NS}" -f -
