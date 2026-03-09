module.exports = {
  routes: [
    {
      method: 'PUT',
      path: '/tasks/orderChange',
      handler: 'task.orderChange',
      config: {
          policies: [],
          middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/tasks/createUserCarte',
      handler: 'task.createUserCarte',
      config: {
          policies: [],
          middlewares: [],
      },
    },
  ],
};