# @notizy/n8n-nodes-notizy

This is the official n8n community node for [Notizy](https://notizy.id). It lets you use Notizy in your n8n workflows.

Notizy is a customer messaging inbox for WhatsApp, Messenger, Instagram, Telegram, live chat and email, with AI agents that answer your customers.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation and enter `@notizy/n8n-nodes-notizy` as the package name.

## Operations

- **Account**
  - **Get Many**: retrieve the connected accounts of every channel. Each account's `id` is the `account_id` used across the Notizy API.

## Credentials

You need a Notizy account and must be an admin of the organization you connect.

1. In the Notizy dashboard, open **Settings > API** and create an API key.
2. In n8n, create a **Notizy API** credential and paste the key.

The key gives full access to your organization, so keep it secret.

## Usage

Add the **Notizy** node to a workflow, choose your credential, then select the **Account** resource and the **Get Many** operation. The node returns one item per connected account.

## Development

```bash
npm install
npm run dev       # starts n8n in Docker with this node loaded, at http://localhost:5678
npm run lint
npm run build
```

`npm run release` bumps the version, tags and pushes. The tag starts the [publish workflow](.github/workflows/publish.yml), which publishes to npm with provenance.

## Resources

- [Notizy API reference](https://api.notizy.id/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
