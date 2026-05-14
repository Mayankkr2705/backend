/**
 * todo controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::todo.todo', ({ strapi }) => ({
  async create(ctx) {
    if (!ctx.state.user) {
      return ctx.unauthorized('You must be logged in to create a todo.');
    }
    
    // Ensure data object exists
    if (!ctx.request.body.data) {
      ctx.request.body.data = {};
    }
    
    // Automatically assign the user to the current authenticated user
    ctx.request.body.data.user = ctx.state.user.id;
    
    return super.create(ctx);
  },

  async find(ctx) {
    if (!ctx.state.user) {
      return ctx.unauthorized('You must be logged in to view todos.');
    }

    // Force the filter to only return the current user's todos
    ctx.query.filters = {
      ...(typeof ctx.query.filters === 'object' ? ctx.query.filters : {}),
      user: {
        id: ctx.state.user.id
      }
    };

    return super.find(ctx);
  },

  async findOne(ctx) {
    if (!ctx.state.user) {
      return ctx.unauthorized('You must be logged in.');
    }

    ctx.query.filters = {
      ...(typeof ctx.query.filters === 'object' ? ctx.query.filters : {}),
      user: {
        id: ctx.state.user.id
      }
    };

    return super.findOne(ctx);
  },

  async update(ctx) {
    if (!ctx.state.user) {
      return ctx.unauthorized('You must be logged in.');
    }

    ctx.query.filters = {
      ...(typeof ctx.query.filters === 'object' ? ctx.query.filters : {}),
      user: {
        id: ctx.state.user.id
      }
    };

    return super.update(ctx);
  },

  async delete(ctx) {
    if (!ctx.state.user) {
      return ctx.unauthorized('You must be logged in.');
    }

    ctx.query.filters = {
      ...(typeof ctx.query.filters === 'object' ? ctx.query.filters : {}),
      user: {
        id: ctx.state.user.id
      }
    };

    return super.delete(ctx);
  }
}));
