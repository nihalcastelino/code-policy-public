# GitHub App Setup

Set up a GitHub App to enable automated PR reviews. When configured, ReviewPolicy will automatically scan pull requests and post review comments with findings.

## How It Works

1. A PR is opened or updated on a connected repository
2. ReviewPolicy receives a webhook event
3. A **prelim scan** runs immediately (static analysis only, ~10 seconds)
4. A **full review** follows (LLM-powered analysis, 1-3 minutes)
5. Both results are posted as a single, updating PR comment

## Step 1: Create a GitHub App

1. Go to **GitHub Settings > Developer settings > GitHub Apps > New GitHub App**
2. Fill in:
   - **App name:** `ReviewPolicy` (or your preferred name)
   - **Homepage URL:** `http://localhost:3002` (or your deployment URL)
   - **Webhook URL:** `https://your-server.com/api/webhooks/github`
   - **Webhook secret:** Generate a random string (save it for later)

## Step 2: Set Permissions

Under **Repository permissions**, set:

| Permission | Access |
|-----------|--------|
| Contents | Read |
| Pull requests | Read & Write |
| Checks | Read & Write |
| Issues | Read & Write |
| Metadata | Read |

Under **Subscribe to events**, check:

- Pull request
- Push

## Step 3: Generate a Private Key

1. After creating the app, go to the app settings
2. Scroll to **Private keys** and click **Generate a private key**
3. Save the downloaded `.pem` file

## Step 4: Install the App

1. Go to your GitHub App's page
2. Click **Install App**
3. Select the organization or account
4. Choose which repositories to give access to

## Step 5: Configure ReviewPolicy

Add these environment variables to your `.env` file:

```env
# GitHub App Configuration
GITHUB_APP_ID=123456
GITHUB_APP_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----"
GITHUB_APP_WEBHOOK_SECRET=your-webhook-secret
GITHUB_APP_SLUG=reviewpolicy
```

For the private key, you can either:
- Paste the full key contents with `\n` for line breaks
- Or set `GITHUB_APP_PRIVATE_KEY_PATH` to the `.pem` file path

Restart the containers:
```bash
docker compose restart api
```

## Step 6: Verify

1. Open the dashboard at **http://localhost:3002**
2. Navigate to the **GitHub App** page
3. You should see your installation listed with connected repositories
4. Open a test PR on a connected repository
5. ReviewPolicy should post a review comment within 1-2 minutes

## Review Comment Format

ReviewPolicy posts a single PR comment that updates through two phases:

**Phase 1 — Quick Scan (immediate):**
- Policy validation results
- Static analysis findings (ESLint, npm audit, security patterns)
- Health score

**Phase 2 — Full Review (1-3 min):**
- The comment is updated in-place with full LLM review results
- Findings grouped by severity: Blockers, Warnings, Suggestions
- Architecture analysis
- Context drift detection (if applicable)
- Policy exception status

## Troubleshooting

**No review comment appears:**
- Check that the webhook URL is publicly accessible (not `localhost` for production)
- Verify `GITHUB_APP_WEBHOOK_SECRET` matches what you set in GitHub
- Check API logs: `docker compose logs api | grep webhook`

**Permission errors:**
- Ensure the app has `pull_requests:write` and `checks:write` permissions
- Re-install the app if you changed permissions after initial install

**Webhook not firing:**
- Go to your GitHub App settings > Advanced > Recent Deliveries
- Check for failed deliveries and inspect the error response

## Note on Local Development

For local development, you need a way to expose your local server to GitHub webhooks. Options:
- [ngrok](https://ngrok.com/) — `ngrok http 3001`
- [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/)
- Deploy to a server with a public IP
