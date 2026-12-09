# Production readiness checklist

Mark each item with evidence (link, command output, dashboard). Unchecked items need an owner and a decision.

**Reliability**
- [ ] CI green; build is reproducible and versioned
- [ ] Health checks and graceful shutdown
- [ ] Timeouts, retries with backoff, and limits on external calls
- [ ] Backups exist **and a restore has been tested**

**Security**
- [ ] Authentication and authorization reviewed; least privilege everywhere
- [ ] Secrets from a secret manager/env, none in git (scanner run)
- [ ] Dependencies audited; HTTPS enforced; security headers; rate limiting
- [ ] Personal data inventory; retention and deletion path

**Observability**
- [ ] Structured logs without secrets/PII; error tracking
- [ ] Metrics and alerts for errors, latency, saturation, and key business events
- [ ] Runbook for the top failure modes; on-call owner named

**Delivery**
- [ ] Staging mirrors production; smoke tests pass
- [ ] Migrations backward-compatible; rollback command documented and rehearsed
- [ ] Feature flags or gradual rollout for risky changes

**Quality**
- [ ] Automated tests cover critical flows; load tested for expected peak
- [ ] Accessibility checked for user-facing pages
- [ ] Known limitations documented
