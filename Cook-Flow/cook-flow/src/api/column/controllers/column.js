'use strict';

/**
 * column controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::column.column', ({ strapi }) => ({
    async getActiveBoardElements(ctx) {
        try {
            const user = ctx.state.user;
            const { id } = ctx.params; 

            if (!user) return ctx.unauthorized('Token Inconnu');

            const columns = await strapi.db.query('api::column.column').findMany({
                where: {
                    user: user.id,  
                    board: id        
                },
                populate: {
                    cards: true     
                }
            });

            ctx.status = 200;
            ctx.body = columns; 
        } catch (err) {
            ctx.status = 500;
        }
    },
    async createUserColumn(ctx) {
        const user = ctx.state.user;
        if(!user) return ctx.unauthorized('Token Inconnu');

        const { columnName, boardId } = ctx.request.body.data;
        const newColumn = await strapi.entityService.create('api::column.column', {
        data: {
            columnName,
            user: user.id,
            board:boardId,
            publishedAt: new Date(),
        },
        });
        ctx.status = 200;
  },
}));