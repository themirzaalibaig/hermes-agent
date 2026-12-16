/** Largest group chat (agents per room). Local patch (360 AI Agents): Hermes ships 6.
 *  This is the ONE place to change it. The gateway reads this value too
 *  (gateway/hosted_room_discussion.py), so Desktop and gateway always agree. */
export const GROUP_CHAT_MAX_MEMBERS = 12
