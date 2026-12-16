#!/bin/bash
# Installs Mage-OS into an empty database and fills it with the demo catalog.
set -eo pipefail
cd /var/www/html
[ -f nginx.conf ] || cp nginx.conf.sample nginx.conf
[ -f app/etc/env.php ] && rm -f app/etc/env.php
bin/magento setup:install --cleanup-database \
  --base-url=http://localhost:8088/ --backend-frontname=admin \
  --db-host=db --db-name=magento --db-user=magento --db-password=magento \
  --admin-firstname=Demo --admin-lastname=Admin --admin-email=admin@example.com \
  --admin-user=admin --admin-password=demo12345 \
  --language=en_US --currency=EGP --timezone=Africa/Cairo --use-rewrites=1 \
  --search-engine=opensearch --opensearch-host=opensearch --opensearch-port=9200 \
  --disable-modules=Magento_TwoFactorAuth > /tmp/install.log 2>&1 || { grep -v 'setup:install \[' /tmp/install.log | tail -25; exit 1; }
tail -3 /tmp/install.log
php /seed/seed.php
bin/magento indexer:reindex | tail -20
bin/magento cache:flush | tail -1
echo INSTALL_OK
