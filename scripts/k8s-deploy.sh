#!/bin/bash

set -e

echo $KUBECONFIG_B64 | base64 -d > /kubeconfig && export KUBECONFIG=/kubeconfig
kubectl config view 
kubectl get nodes

echo $CI_DEPLOY_USER
kubectl create secret docker-registry grupp14-registry \
    --docker-server=$CI_REGISTRY \
    --docker-username=$CI_DEPLOY_USER \
    --docker-password=$CI_DEPLOY_PASSWORD \
    --dry-run=client -o yaml | kubectl apply -f -

export DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PWD}@${STACK_NAME}-db:5432/${POSTGRES_DB}"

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
