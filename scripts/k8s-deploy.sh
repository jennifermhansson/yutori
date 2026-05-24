#!/bin/bash

set -e

echo $KUBECONFIG_B64 | base64 -d > /kubeconfig && export KUBECONFIG=/kubeconfig
kubectl config view 
kubectl get nodes

echo "USER: $CI_DEPLOY_USER"
kubectl create secret docker-registry grupp14-registry \
    --docker-server=$CI_REGISTRY \
    --docker-username=$CI_DEPLOY_USER \
    --docker-password=$CI_DEPLOY_PASSWORD \
    --dry-run=client -o yaml | kubectl apply -f -

if [ "$CI_COMMIT_REF_NAME" = "$CI_DEFAULT_BRANCH" ]; then
    export STACK_NAME="main-${CI_PROJECT_NAME}"
else 
    export STACK_NAME="mr-${CI_PROJECT_NAME}-${CI_COMMIT_REF_SLUG}"
fi
export DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PWD}@yutori-psql-db:5432/${POSTGRES_DB}"
export FRONTEND_IMAGE="${CI_REGISTRY_IMAGE}/frontend:${CI_COMMIT_SHORT_SHA}"
export BACKEND_IMAGE="${CI_REGISTRY_IMAGE}/backend:${CI_COMMIT_SHORT_SHA}"

cd k8s/frontend
envsubst '${STACK_NAME}' < service.yaml | kubectl apply -n "${KUBE_NS}" -f -
envsubst '${STACK_NAME} ${FRONTEND_IMAGE} ${REPLICAS}' < deployment.yaml | kubectl apply -n "${KUBE_NS}" -f -

cd ../backend
envsubst '${STACK_NAME}' < service.yaml | kubectl apply -n "${KUBE_NS}" -f -
envsubst '${STACK_NAME} ${BACKEND_IMAGE} ${REPLICAS} ${DATABASE_URL} ${AUTH0_DOMAIN} ${AUTH0_AUDIENCE} ${APP_HOST}' \
    < deployment.yaml | kubectl apply -n "${KUBE_NS}" -f -

cd ../db
envsubst '${STACK_NAME}' < service.yaml | kubectl apply -n "${KUBE_NS}" -f -
envsubst '${POSTGRES_USER} ${POSTGRES_PWD} ${POSTGRES_DB}' \
    < statefulset.yaml | kubectl apply -n "${KUBE_NS}" -f -

cd ..
envsubst '${STACK_NAME} ${APP_HOST}' < ingress.yaml | kubectl apply -n "${KUBE_NS}" -f - 

if [ "$CI_COMMIT_REF_NAME" = "$CI_DEFAULT_BRANCH" ]; then
    cd monitoring
    envsubst '${STACK_NAME}' < servicemonitor.yaml | kubectl apply -n "${KUBE_NS}" -f -
    envsubst '${STACK_NAME}' < prometheusrule.yaml | kubectl apply -n "${KUBE_NS}" -f -
    envsubst '${STACK_NAME}' < grafana-dashboard.yaml | kubectl apply -n "${KUBE_NS}" -f -
fi

kubectl rollout status deployment/${STACK_NAME}-backend -n "${KUBE_NS}" --timeout=120s
kubectl rollout status deployment/${STACK_NAME}-frontend -n "${KUBE_NS}" --timeout=120s
