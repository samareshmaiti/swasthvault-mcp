# MCP Architecture

## Overview

The MCP server acts as the orchestration layer
for AI agents and workflows.

---

# Architecture

Angular Frontend
        ↓
MCP Gateway
        ↓
AI Orchestrator
        ↓
Tool Registry
        ↓
Spring Boot APIs
        ↓
Kafka + Redis + PostgreSQL

---

# Responsibilities

The MCP layer is responsible for:

- Agent orchestration
- Workflow execution
- Prompt management
- Tool invocation
- AI reasoning
- Context management

---

# AI Agents

## Planner Agent

Breaks tasks into subtasks.

## Coding Agent

Generates and modifies code.

## Testing Agent

Runs tests and validates outputs.

## Debugging Agent

Analyzes logs and fixes failures.

## Deployment Agent

Builds Docker containers
and deploys applications.

---

# Tool Layer

Supported tools:

- read_repo
- modify_file
- run_tests
- build_docker
- deploy_service
- analyze_logs

---

# Event Flow

User Request
      ↓
Intent Classification
      ↓
Planner Agent
      ↓
Tool Selection
      ↓
Execution
      ↓
Response Formatter
      ↓
Frontend

---

# Security

- JWT Authentication
- RBAC
- Audit Logging
- Request Tracing
- Tool Restrictions