

'use strict';

/**
 * column controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::task.task', ({ strapi }) => ({
    async orderChange(ctx) {
        try {
            const user = ctx.state.user;
            const { cards } = ctx.request.body;

            if (!user) return ctx.unauthorized('Token Inconnu');


            const promises = cards.map(card => {
                return strapi.entityService.update('api::task.task', card.id, {
                    data: { order: card.order }
                });
            });

                    
            await Promise.all(promises);
            
            ctx.status = 200;
            return (ctx.body = { message: "Ok" });
        } catch (err) {
            ctx.status = 500;
        }
        },

    async createUserCarte(ctx) {
            const user = ctx.state.user;
            if(!user) return ctx.unauthorized('Token Inconnu');

            const { Order,columnId } = ctx.request.body.data;
            
            const task = await strapi.entityService.create('api::task.task', {
            data: {
                taskName:"Nouvelle Carte",
                user: user.id,
                order:Order,
                statue:"space",
                description:"",
                column:columnId,
                publishedAt: new Date(),
            },
            
            }
        );
            ctx.status = 200;
            ctx.body = { data: task };
    },
}));