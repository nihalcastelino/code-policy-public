---
meta:
  version: "2.0"
  enforcement_level: "WARN"
  last_updated: "2026-03-15"

# Generated based on repository analysis:
# - src/ directory structure

mr_structure:
  title:
    min_length: 10
    pattern: "^(feat|fix|docs|refactor|test|chore|perf|style):\\s.+"
    enforcement: "WARN"
    message: "Use conventional commits format"

  description:
    min_total_length: 30
    enforcement: "WARN"
    required_sections:
      - name: "## What Changed"
        min_length: 20
        enforcement: "WARN"
      - name: "## Why"
        min_length: 10
        enforcement: "WARN"

code_rules:
  anti_patterns:
    - name: "no-hardcoded-passwords"
      pattern: "password\\s*=\\s*['\"]"
      severity: "block"
      message: "Do not hardcode passwords — use environment variables"
    - name: "no-hardcoded-api-keys"
      pattern: "api[_-]?key\\s*=\\s*['\"]"
      severity: "block"
      message: "API keys must not be hardcoded — use environment variables"
    - name: "no-hardcoded-secrets"
      pattern: "secret\\s*=\\s*['\"]"
      severity: "block"
      message: "Do not hardcode secrets — use environment variables"

security:
  secrets:
    forbidden_patterns:
      - "password\\s*=\\s*['\"]"
      - "api[_-]?key\\s*=\\s*['\"]"
      - "secret\\s*=\\s*['\"]"
    enforcement: "BLOCK"
    message: "Hardcoded secrets detected — use environment variables"

testing:
  new_routes:
    require_tests: true
    test_pattern: ".*\\.(test|spec)\\.(ts|js|tsx|jsx)$"
    enforcement: "WARN"

---

# Code Review Policy

## Overview

This is an auto-generated baseline policy for your project project.

**✨ Customize this policy to match your team's needs!**


## Security Rules

- **No hardcoded secrets**: API keys, passwords, and secrets must use environment variables
- **Secure authentication**: Follow documented security patterns
- **Input validation**: Always validate user input

## Code Quality

- **Readable code**: Use clear variable and function names
- **Function size**: Keep functions focused and under 50 lines
- **Comments**: Explain WHY, not WHAT
- **Testing**: Include tests for new features

## Testing Requirements

- Unit tests for business logic
- Integration tests for critical paths
- Update tests when changing behavior

---

## Next Steps

1. **Review this policy** - Customize rules for your team
2. **Add team conventions** - Document your specific practices
3. **Configure enforcement** - Set BLOCK vs WARN appropriately
4. **Consider adding ADRs** - Document architecture decisions in docs/adr/

## Policy Format

This policy uses YAML frontmatter + Markdown. The YAML section defines rules (enforced automatically), and the Markdown section provides context (for human reviewers).

**Learn more:** See documentation for full policy syntax and examples.
