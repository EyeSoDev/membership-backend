import users from './member.js';

const mountRoutes = (app) => {
  app.use('/members', users)
}

export default mountRoutes
