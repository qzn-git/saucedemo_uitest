@echo off
set HTTP_PROXY=
set HTTPS_PROXY=
set http_proxy=
set https_proxy=
npx playwright test --project=chromium tests/saucedemo-test.spec.js --reporter=line