# Local demo: Magento backend + storefront

Run the storefront against a small Magento store on your own machine, with no
connection to any live store. Use it for screenshots, development and test orders.

| Part | Folder | URL |
| --- | --- | --- |
| Storefront (run copy) | `../storefront-demo` | http://localhost:3100/en and http://localhost:3100/ar |
| Magento GraphQL | `demo/` in this repository | http://localhost:8088/graphql |
| Magento admin | same | http://localhost:8088/admin (`admin` / `demo12345`) |

The passwords are for this local demo only. Both ports listen on localhost only.

## What is in the backend

- **Mage-OS 2.3.0**, a free Magento Open Source distribution. It needs no Adobe keys.
- **Four Docker containers**: nginx, PHP 8.3, MariaDB 10.6, OpenSearch 2.12. About 1.2 GB of RAM when idle.
- **Demo store "Bayt"**: English and Arabic store views, EGP prices, 6 categories and 24 products (one out of stock), flat-rate delivery and cash on delivery.
- **Images**: product photos only, from [dummyjson.com](https://dummyjson.com). No people.

```
demo/
  compose.yaml          containers, ports, memory and CPU limits
  nginx/                small nginx config
  seed/install.sh       installs Magento, then runs the seed
  seed/seed.php         store views, categories, products, home page, checkout settings
  seed/products.json    product names, prices and texts (edit this to change the catalog)
  seed/img/             product images, named <id>-<n>.png, and hero.png
```

The Magento code and the database live in Docker volumes, not in the repository.

## Requirements

Docker with Compose, Node.js 20+, about 3 GB of disk space and 2-4 GB of free RAM.

## First install

### 1. Download Magento

```bash
cd demo
docker compose up -d db opensearch phpfpm
docker compose exec phpfpm composer create-project --no-interaction \
  --repository-url=https://repo.mage-os.org/ \
  mage-os/project-community-edition=2.3.0 .
```

This is the slowest step. It needs an empty `code` volume, so run it once.

### 2. Install the store and load the products

```bash
docker compose exec phpfpm bash /seed/install.sh
docker compose up -d app
```

It ends with `INSTALL_OK`. **It erases the demo database first**, so run it again only to start over.

Check the API:

```bash
curl -s http://localhost:8088/graphql -H 'Content-Type: application/json' \
  -d '{"query":"{ products(search: \"\") { total_count } }"}'
```

### 3. Make a run copy of the storefront

Run these from the repository root. The copy keeps your own `.env` untouched, so the demo can never reach the store set there.

```bash
cd ..    # back from demo/ to the repository root
mkdir ../storefront-demo
git ls-files -co --exclude-standard -z | tar --null -T - -c | tar x -C ../storefront-demo --exclude='demo/*'
cd ../storefront-demo
npm ci
printf 'MAGENTO_GRAPHQL_URL=http://localhost:8088/graphql\nSITE_URL=http://localhost:3100\n' > .env
```

In the copy's `next.config.ts`, allow images from the local backend:

```ts
images: {
  dangerouslyAllowLocalIP: true, // local demo only, never in production
  remotePatterns: magentoHost
    ? [{ protocol: "http", hostname: magentoHost, port: "8088", pathname: "/media/**" }]
    : [],
```

### 4. Build and run

The backend must be running, because the build reads the catalog.

```bash
npm run build
npx next start -p 3100 -H 127.0.0.1
```

## Daily use

Run these from the repository root.

```bash
# Start
docker compose -f demo/compose.yaml up -d
(cd ../storefront-demo && npx next start -p 3100 -H 127.0.0.1)

# Stop: Ctrl+C in the storefront terminal, then
docker compose -f demo/compose.yaml stop

# Delete the whole demo store, including the Magento code, for good
docker compose -f demo/compose.yaml down -v

# Delete the run copy (step 3 makes it again)
rm -rf ../storefront-demo
```

Catalog changes can take a while to show, because the storefront caches pages. Rebuild it to see them at once.

### Screenshots

```bash
cd ../storefront-demo
mkdir -p screenshots
node scripts/demo-screenshots.mjs screenshots
```

It needs Google Chrome and opens one page at a time.

## Troubleshooting

| Problem | Cause and fix |
| --- | --- |
| Requests hang, nginx log shows `exited on signal 9` | nginx ran out of memory. The image's default config reserves about a million connections; keep the `nginx/nginx.conf` mount. |
| No products right after starting | OpenSearch was not ready and Magento cached the empty result. Run `docker compose exec phpfpm bin/magento cache:flush`. |
| `502 Bad Gateway` | PHP listens on `/sock/docker.sock`, not port 9000. Both `app` and `phpfpm` need the `sock` volume. |
| Product images do not load | Check the `images` settings in step 3, then rebuild. |
| Port in use | Change `8088` in `demo/compose.yaml`, `demo/seed/install.sh`, `.env` and `next.config.ts`, then install again. |
