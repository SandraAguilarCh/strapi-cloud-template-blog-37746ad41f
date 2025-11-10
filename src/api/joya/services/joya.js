'use strict';

/**
 * joya service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::joya.joya');
