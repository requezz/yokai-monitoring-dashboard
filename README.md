# Yokai Monitoring Dashboard

Дашборд для мониторинга духовных аномалий (ёкаев) в режиме реального времени. Разработан для операторов по отлову духов в Токио :)
## Быстрый старт

### Запуск через Docker Compose

```bash
docker-compose up
```

Приложение будет доступно по адресу: **http://localhost:3000**

### Локальная разработка

1. Установите зависимости:
```bash
npm install
```

2. Запустите dev-сервер:
```bash
npm run dev
```

3. Откройте [http://localhost:3000/monitoring](http://localhost:3000/monitoring)

### Команды

- `npm run dev` — запуск dev-сервера
- `npm run build` — production build
- `npm run start` — запуск production-сервера
- `npm run lint` — проверка кода