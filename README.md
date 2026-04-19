# Honvia ERP Backend

Backend ERP cho hệ thống quản lý chuỗi cung ứng thủy sản Honvia, xây dựng theo hướng modular, RESTful API, deploy trên AWS EC2 + DynamoDB.

---

## Tech Stack

- **Runtime:** Node.js 18 (HTTP thuần, không dùng Express)
- **Database:** AWS DynamoDB
- **Auth:** JWT (jsonwebtoken)
- **Logging:** Winston + CloudWatch
- **Deploy:** AWS EC2 + PM2
- **CI/CD:** GitHub Actions
- **Test:** Jest + Supertest

---

## Cấu trúc thư mục

```
src/
├── config/          # Cấu hình env, AWS, logger
├── core/            # Router, response, validator, auth, errors
├── middleware/      # Auth, CORS, rate-limit, security, logging
├── modules/         # Các module nghiệp vụ
│   ├── auth/
│   ├── account/
│   ├── user/
│   ├── farm/
│   ├── raw-lot/
│   ├── raw-area/
│   ├── warehouse/
│   ├── warehouse-manager/
│   ├── inventory/
│   ├── inventory-transaction/
│   ├── production/
│   ├── lot-link/
│   ├── trace/
│   ├── trace-event/
│   ├── bom/
│   ├── dashboard/
│   └── files/
└── shared/          # DB client, events, storage, schemas
tests/               # Unit + Integration tests
infrastructure/      # AWS infrastructure definitions
```

---

## Chạy local

```bash
# Cài dependencies
npm install

# Chạy dev (nodemon)
npm run dev

# Chạy test
npm test

# Chạy test với coverage
npm run test:coverage
```

---

## Biến môi trường

Tạo file `.env` từ `.env.example`:

| Biến | Mô tả |
|---|---|
| `NODE_ENV` | `development` hoặc `production` |
| `PORT` | Port server (mặc định 3000) |
| `AWS_REGION` | AWS region |
| `AWS_ACCESS_KEY_ID` | AWS access key |
| `AWS_SECRET_ACCESS_KEY` | AWS secret key |
| `DYNAMO_TABLE_PREFIX` | Prefix tên bảng DynamoDB |
| `JWT_SECRET` | Secret key cho JWT |
| `JWT_EXPIRES_IN` | Thời gian hết hạn JWT (vd: `7d`) |
| `CORS_ORIGIN` | Domain frontend được phép |

---

## API Endpoints

### Auth
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| POST | `/auth/login` | Đăng nhập | ❌ |
| GET | `/auth/me` | Thông tin user hiện tại | ✅ |

### Raw Lots
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/raw-lots` | Lấy danh sách raw lot | ✅ |
| POST | `/raw-lots` | Tạo raw lot mới | ✅ Admin |
| GET | `/raw-lots/:id` | Lấy raw lot theo ID | ✅ |
| PUT | `/raw-lots/:id` | Cập nhật raw lot | ✅ Admin |
| DELETE | `/raw-lots/:id` | Xóa raw lot | ✅ Admin |

### Farms
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/farms` | Lấy danh sách farm | ✅ |
| POST | `/farms` | Tạo farm mới | ✅ Admin |
| GET | `/farms/:id` | Lấy farm theo ID | ✅ |
| PUT | `/farms/:id` | Cập nhật farm | ✅ Admin |

### Inventory
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/inventories` | Lấy danh sách tồn kho | ✅ |
| POST | `/inventories` | Tạo inventory | ✅ Admin |
| GET | `/inventories/:id` | Lấy inventory theo ID | ✅ |
| PUT | `/inventories/:id` | Cập nhật inventory | ✅ Admin |

### Production
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/productions` | Lấy danh sách sản xuất | ✅ |
| POST | `/productions` | Tạo lệnh sản xuất | ✅ Admin |
| GET | `/productions/:id` | Lấy production theo ID | ✅ |

### Trace
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/trace/raw-lot?rawLotCode=` | Trace theo raw lot | ✅ |
| GET | `/trace/fg-lot?fgLotCode=` | Trace theo FG lot | ✅ |
| GET | `/trace/timeline?lotCode=` | Timeline sự kiện | ✅ |
| GET | `/trace/lineage?lotCode=` | Lineage cha/con | ✅ |

### Trace Events
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/trace-events` | Lấy danh sách events | ✅ |
| POST | `/trace-events` | Tạo trace event | ✅ Admin |
| GET | `/trace-events/:id` | Lấy event theo ID | ✅ |

### System
| Method | Path | Mô tả | Auth |
|---|---|---|---|
| GET | `/health` | Health check | ❌ |
| GET | `/config` | Xem config | ❌ |

---

## Authentication

Dùng JWT Bearer Token:

```
Authorization: Bearer <token>
```

**Dev tokens (chỉ dùng khi `NODE_ENV=development`):**
- `dev-admin-token` — role admin
- `dev-user-token` — role user
- `dev-manager-token` — role manager

---

## Deploy

### EC2
```bash
# SSH vào EC2
ssh -i honvia-key.pem ec2-user@<EC2_IP>

# Pull code mới
cd ~/honviaerp-backend
git pull
pm2 restart honviaerp-backend --update-env
```

### CI/CD
Push lên branch `main` sẽ tự động deploy qua GitHub Actions.

---

## Test

```bash
# Chạy tất cả test
npm test

# Chạy test cụ thể
npm test -- tests/auth/auth.test.js

# Xem coverage
npm run test:coverage
```

**Test coverage hiện tại:** 71 test cases (unit + integration)

---

## Monitoring

- **Logs:** AWS CloudWatch Log Group `honviaerp-backend`
- **Metrics:** CPU, Memory, Disk qua CloudWatch Agent
- **Alerts:** SNS email khi CPU > 80%

---

## License

ISC © 2026 Honvia Systems