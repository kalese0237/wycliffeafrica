#!/bin/sh
# Production entrypoint. glibc reads MALLOC_* once at process start, so they
# must be set here, not from inside Node. Image optimisation (sharp/libvips on
# libuv threads) otherwise spreads ~17 malloc arenas and idles at ~1 GB RSS;
# these cap it at ~200 MB with no measurable slowdown.
export MALLOC_ARENA_MAX="${MALLOC_ARENA_MAX:-1}"
export MALLOC_MMAP_THRESHOLD_="${MALLOC_MMAP_THRESHOLD_:-131072}"
export MALLOC_TRIM_THRESHOLD_="${MALLOC_TRIM_THRESHOLD_:-131072}"
# Railway sets HOSTNAME to the container id, which Next would bind to instead
# of all interfaces, failing the healthcheck. Always override it.
export HOSTNAME=0.0.0.0
export PORT="${PORT:-8080}"
exec node .next/standalone/server.js
