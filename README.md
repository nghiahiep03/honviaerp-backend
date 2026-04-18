# Honvia ERP Backend

Backend ERP cho Honvia, xây theo hướng modular và serverless-ready.

## Cấu trúc chính

- `src/config`: cấu hình hệ thống
- `src/core`: router, response, logger, errors
- `src/middleware`: auth, validation, permission, error handling
- `src/modules`: các module nghiệp vụ
- `src/shared`: db, events, storage, schemas, mappers
- `infrastructure`: API Gateway, IAM, DynamoDB, S3, EventBridge, Lambda
- `tests`: smoke tests

## Các module hiện có

- auth
- account
- user
- dashboard
- farm
- warehouse
- warehouse-manager
- raw-area
- trace
- production
- bom
- files

## Chạy local

```bash
npm install
npm run dev