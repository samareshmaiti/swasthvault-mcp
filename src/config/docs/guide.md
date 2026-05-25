# Tool Guide

## Overview

AI agents use tools to interact
with systems and infrastructure.

---

# Available Tools

## read_repo

Reads repository files.

Input:

{
  "path": "src/app.ts"
}

---

## modify_file

Updates source code files.

Input:

{
  "path": "src/app.ts",
  "content": "..."
}

---

## run_tests

Runs automated tests.

Example:

npm test

---

## build_docker

Builds Docker image.

Example:

docker build -t app .

---

## deploy_service

Deploys application to Kubernetes.

Example:

kubectl apply -f deployment.yaml

---

## analyze_logs

Analyzes service logs.

Example:

kubectl logs service-name

---

# Tool Execution Flow

User Request
      ↓
AI Agent
      ↓
Tool Registry
      ↓
Tool Invocation
      ↓
Execution Result
      ↓
AI Response

---

# Tool Restrictions

Dangerous commands are blocked.

Examples:

- rm -rf /
- shutdown
- unrestricted shell access

---

# Audit Logging

Every tool execution is logged.