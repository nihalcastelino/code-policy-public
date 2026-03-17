# ADR-002: Security Coding Practices

**Status:** Accepted

**Date:** 2026-03-17

**Context:**
The project must follow secure coding practices. Eval and console.log in production code are security and operational risks.

**Decision:**
We will ban eval() usage and require structured logging instead of console.log.

## Implementation Rules

1. **NEVER use eval in any source file**
2. **NEVER use console.log in production code**
3. **All secrets SHOULD use environment variable references**

```typescript
// ❌ WRONG: Using eval
eval(userInput)
```

```typescript
// ❌ WRONG: Console.log in production
console.log(data)
```

**Consequences:**
**Positive:**
- No code injection vulnerabilities
- Clean production logs

**Negative:**
- Developers must learn new patterns
