# Code review checklist

**Correctness**
- [ ] Does it do what the issue/spec says? Edge cases (empty, null, boundaries, large input)?
- [ ] Errors handled and surfaced sensibly; no swallowed exceptions.

**Tests**
- [ ] New behaviour is tested; tests would fail if the code were wrong.
- [ ] Tests are deterministic (no real network, time, randomness).

**Security**
- [ ] Input validated; queries parameterized; output encoded.
- [ ] Authorization checked on every access path, including object-level checks.
- [ ] No secrets or personal data in code, logs or fixtures.
- [ ] New dependencies are needed, maintained and from the expected publisher.

**Design and maintainability**
- [ ] Fits existing patterns; no unrelated refactors mixed in.
- [ ] Names and comments explain intent; no dead code.

**Operations**
- [ ] Migrations reversible and safe under load; backward-compatible deploy order.
- [ ] Logging/metrics sufficient to diagnose failures; performance traps (N+1, unbounded loops) avoided.

**AI-generated code**
- [ ] The author can explain every part. No invented APIs or packages (they exist and behave as used).
