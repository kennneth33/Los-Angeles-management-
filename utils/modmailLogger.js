module.exports = {
  async logModmail(client, title, description) {
    const channel = client.channels.cache.get(process.env.MODMAIL_LOG_CHANNEL_ID);
    if (!channel) return;

    channel.send({
      embeds: [{
        title,
        description,
        color: 0xffcc00,
        timestamp: new Date()
      }]
    });
  }
};
