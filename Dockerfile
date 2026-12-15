# Use the official Node.js LTS image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Install tools required at runtime (git for the auto-update entrypoint,
# serve for the static production build produced by `output: 'export'`)
RUN apk add --no-cache git && npm install -g serve@14.2.4

# Serve the site at the domain root (GitHub Pages uses /jade-diy-web-installer)
ENV BASE_PATH="" \
    NEXT_TELEMETRY_DISABLED=1

# Copy package.json and package-lock.json for dependency installation
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Copy entrypoint that refreshes the repo when the container starts
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Expose the default Next.js port
EXPOSE 3000

# Build the production (static export) site after the entrypoint has pulled the
# latest code, then serve ./out. `next start` does not work with output: 'export'.
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["sh", "-c", "npm run build && exec serve out --listen tcp://0.0.0.0:3000 --no-clipboard"]
