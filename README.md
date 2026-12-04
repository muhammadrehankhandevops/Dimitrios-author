This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Reader reviews (MongoDB)

The "Write a Review" and "Reader Reviews" overlays on the home page call `app/api/reviews/route.ts`, which stores reviews in MongoDB (`lib/reviews.ts`).

| Variable      | Required               | Description                                                                                             |
| ------------- | ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `MONGODB_URI` | yes, in production     | Connection string, e.g. `mongodb://user:pass@host:27017/?authSource=admin` or an Atlas `mongodb+srv://` |
| `MONGODB_DB`  | no (default `dimitrios`) | Database name                                                                                          |

The `reviews` collection and its indexes (`id` unique, `createdAt` descending) are created automatically on first use. There is no migration step.

Without `MONGODB_URI`, `next dev` keeps reviews in `data/reviews.json` (git-ignored). A production build has no fallback: `/api/reviews` answers `503` and logs `MONGODB_URI is not set`.

### Deploying with docker compose

1. On the server, create a `.env` file next to `docker-compose.yml` (it is in `.dockerignore`, so it is never baked into the image):

   ```
   MONGODB_URI=mongodb://user:pass@host:27017/?authSource=admin
   MONGODB_DB=dimitrios
   ```

2. `docker compose up -d --build`. Compose passes both values through the `environment:` block.

3. Check: `curl -s http://127.0.0.1:3000/api/reviews` should print `{"reviews":[]}`. A `503` means the URI is missing or the database is unreachable; `docker logs dimitrios-frontend` shows the reason.

Where to run MongoDB, either works:

- **MongoDB Atlas**: create a cluster, a database user with `readWrite` on `dimitrios`, and allow the server's public IP under Network Access. Use the `mongodb+srv://` URI it gives you.
- **Container on the same host**: add a `mongo:7` service with a named volume to the compose file and point the frontend at it over the compose network, e.g. `MONGODB_URI=mongodb://mongo:27017`:

  ```yaml
  mongo:
    image: mongo:7
    container_name: dimitrios-mongo
    restart: always
    volumes:
      - dimitrios-mongo-data:/data/db
  volumes:
    dimitrios-mongo-data:
  ```

  Do not publish port 27017 to the internet; the frontend reaches it over the internal network.

Reviews are inserted as-is (no moderation). To hide one, delete its document from the `reviews` collection.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
