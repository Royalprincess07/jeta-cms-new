/**
 * h router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::h.h', {
  config: {
    find: { auth: false },
    findOne: { auth: false },
  },
});
