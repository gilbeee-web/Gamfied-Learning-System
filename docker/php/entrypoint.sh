#!/bin/sh
set -e

until php artisan migrate:status > /dev/null 2>&1; do
  echo "Waiting for database..."
  sleep 2
done

php artisan storage:link || true
php artisan migrate --force

php artisan config:cache
php artisan route:cache
php artisan view:cache


exec "$@"