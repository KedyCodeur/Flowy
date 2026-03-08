module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/columns/getActiveBoardElements/:id',
      handler: 'column.getActiveBoardElements',
      config: {
          policies: [],
          middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/columns/createUserColumn',
      handler: 'column.createUserColumn',
      config: {
          policies: [],
          middlewares: [],
      },
    },
  ],
};