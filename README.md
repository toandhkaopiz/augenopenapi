# Zudoku App

This Zudoku app that was created with [`create-zudoku`](https://zudoku.dev/docs).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/intro.mdx`. You will see the content
automatically update as you save the file.

## Prism Mock Server

This project includes a unified Prism mock server that serves all OpenAPI specifications simultaneously. A single entry point on port 4010 routes requests to the appropriate API based on path prefixes.

### Installation

First, install dependencies:

```bash
npm install
```

### Running Mock Server

To start the unified mock server with all APIs:

```bash
npm run mock
```

This will:
1. Start individual Prism mock servers for each API specification
2. Start a unified proxy server on **http://localhost:4010** that routes requests to the appropriate API

### API Endpoints

All APIs are available through the unified server with path prefixes:

- **Food Delivery API**: `http://localhost:4010/food-delivery/*`
  - Example: `http://localhost:4010/food-delivery/restaurants`
  - Example: `http://localhost:4010/food-delivery/auth/login`

- **Storefront API**: `http://localhost:4010/storefront/*`
  - Example: `http://localhost:4010/storefront/products`
  - Example: `http://localhost:4010/storefront/auth/login`

- **Social Media API**: `http://localhost:4010/social-media/*`
  - Example: `http://localhost:4010/social-media/posts`
  - Example: `http://localhost:4010/social-media/auth/login`

### Health Check

Check server status:

```bash
curl http://localhost:4010/health
```

### API Documentation

The OpenAPI specifications are located in the `apis/` directory:
- `food-delivery.en.yaml` / `food-delivery.jp.yaml`
- `storefront.en.yaml` / `storefront.jp.yaml`
- `social-media.en.yaml` / `social-media.jp.yaml`

All APIs are served simultaneously without merging the OpenAPI files. Each API runs on its own Prism instance internally, and the proxy server routes requests based on path prefixes.

## Learn More

To learn more about Zudoku, you can visit the [Zudoku documentation](https://zudoku.dev/docs).

To connect with the community join the
[GitHub Discussions](https://github.com/zuplo/zudoku/discussions) or
[Discord](https://discord.zudoku.dev).
