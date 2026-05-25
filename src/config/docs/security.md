# Security Guide

## Authentication

JWT-based authentication is used.

Tokens are required for all
protected endpoints.

---

# Authorization

Role-based access control:

- ADMIN
- DOCTOR
- PATIENT
- DEVOPS

---

# Security Best Practices

- Never hardcode secrets
- Store secrets in .env
- Rotate API keys regularly
- Enable HTTPS
- Validate input payloads
- Sanitize AI prompts

---

# AI Security

## Prompt Injection Prevention

- Validate user prompts
- Restrict dangerous instructions
- Prevent unrestricted tool execution

---

# Tool Execution Safety

- Sandbox generated code
- Restrict shell access
- Validate commands
- Log all executions

---

# Logging

Critical actions are audit logged.

Examples:

- deployments
- admin logins
- tool execution
- agent workflows

---

# Infrastructure Security

- Use Kubernetes RBAC
- Use Vault for secrets
- Restrict Redis access
- Restrict Kafka access
- Enable firewall rules