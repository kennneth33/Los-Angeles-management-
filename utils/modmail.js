const db = require("./database");

module.exports = {
  async isBanned(userId) {
    const result = await db.query(
      "SELECT * FROM modmail_bans WHERE user_id = $1",
      [userId]
    );
    return result.rows.length > 0;
  },

  async banUser(userId, moderatorId, reason) {
    await db.query(
      "INSERT INTO modmail_bans (user_id, moderator_id, reason) VALUES ($1, $2, $3) ON CONFLICT (user_id) DO NOTHING",
      [userId, moderatorId, reason]
    );
  },

  async clearUser(userId) {
    await db.query(
      "DELETE FROM modmail_bans WHERE user_id = $1",
      [userId]
    );
  }
};