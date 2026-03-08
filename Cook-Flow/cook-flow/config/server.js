module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
  cors: {
    origin: ["http://localhost:5173"], // Frontend adresin
    headers: ["Content-Type", "Authorization"],
    credentials: true,                  // <-- çok önemli
  },
});
