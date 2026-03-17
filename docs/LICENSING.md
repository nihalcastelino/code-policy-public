# ReviewPolicy Licensing

## Tiers

### Free Tier (default, no key needed)
- Up to 3 repositories
- Policy validation (static analysis)
- ESLint + npm-audit + security pattern scanning
- Basic health scoring
- Dashboard access
- 10 natural-language search queries/day

### Pro Tier (license key required)
- Unlimited repositories
- Multi-LLM consensus review
- AI code detection (behavioral signals)
- Auto-fix with LLM critique
- Jira/Trello business context integration
- Learning engine (pattern memory)
- Context drift detection
- Policy exception governance
- Proof artifacts (exportable HTML)
- Knowledge embedding (RAG)
- Unlimited NL search
- Priority support

### Enterprise Tier (license key required)
- Everything in Pro
- GitHub App integration (automated PR reviews)
- Custom policy templates
- Centralized policy sync across repos
- Audit logs
- Dedicated support
- Custom integrations

## Activating a License

### Via Dashboard

1. Go to **Settings > License**
2. Enter your license key
3. Click **Activate**

### Via CLI

```sh
npx review-policy license activate <your-key>
```

### Via Environment Variable

Add to your `.env` file:

```env
LICENSE_KEY=RP-PRO-USER123-20261231-ABCD1234EFGH
```

Then restart:
```bash
docker compose restart api
```

## License Key Format

Keys follow the pattern: `RP-{TIER}-{USERID}-{EXPIRY}-{CHECKSUM}`

Examples:
- `RP-PRO-USER123-20261231-ABCD1234EFGH` (Pro, expires Dec 31 2026)
- `RP-ENT-ORG456-20271231-WXYZ5678IJKL` (Enterprise, expires Dec 31 2027)

## Deactivating a License

### Via Dashboard

1. Go to **Settings > License**
2. Click **Deactivate License**

This reverts to the Free tier. Your data and repositories are preserved.

### Via CLI

```sh
npx review-policy license deactivate
```

## Getting a License Key

- **Beta testers:** Check your onboarding email for your key.
- **New users:** Contact support@reviewpolicy.dev
- **Enterprise inquiries:** Contact sales@reviewpolicy.dev

## FAQ

**What happens when my license expires?**
You revert to the Free tier. Existing reports and data are preserved. You can still view past scan results. New scans will run with Free tier features only.

**Can I switch tiers?**
Yes. Activate a new key to upgrade. The old key is automatically replaced.

**Is the license per-machine or per-user?**
Per deployment. One key covers one running instance of ReviewPolicy.

**Do I need a license for heuristic-only mode?**
No. Static analysis (ESLint, npm audit, security patterns, health scoring) is always available in the Free tier.
