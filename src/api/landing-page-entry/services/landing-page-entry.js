'use strict';

/**
 * landing-pages service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::landing-page-entry.landing-page-entry');
