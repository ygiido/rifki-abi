const { Events } = require('discord.js');
const { Ticket } = require('../database/models');

module.exports = {
  name: Events.ChannelDelete,
  async execute(channel) {
    if (!channel || !channel.id) return;
    try {
      await Ticket.updateOne(
        { channelId: channel.id, status: 'open' },
        {
          $set: {
            status: 'closed',
            closeReason: 'Kanal elle silindi',
            closedAt: new Date()
          }
        }
      );
    } catch (err) {
      console.error('⚠️ [ChannelDelete Temizlik Hatası]:', err.message);
    }
  }
};
