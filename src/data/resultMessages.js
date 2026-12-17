export const RESULT_MESSAGES = {
  couple: {
    perfectBoth: [
      '🏆🥰 "8/8 for BOTH of you?! Certified soulmates—zero notes, pure perfection!"',
      '💍✨ "Full marks on both sides! You two literally share the same heartbeat!"',
    ],
    sameScore: [
  '🥰 "Two hearts, one connection! You both know each other by heart!"',
  '💕 "It\'s not just about matching answers; it\'s about understanding each other!"',
  '✨ "Same answers, same vibes, and one beautiful connection!"',
  '❤️ "Looks like you both pay attention to even the smallest details about each other!"',
  '🫶 "A perfect match! You both speak the same language without saying a word!"',
  '🌍 "Out of all the people in the world, you two understand each other so well!"',
  '💖 "Your connection is stronger than this little quiz can measure!"',
  '🦋 "It\'s amazing how two different minds can think so alike!"',
  '🌹 "You don\'t just know each other; you remember the little things that matter!"',
  '💞 "Double the smiles, double the happiness! Keep creating beautiful memories together!"',
],
    differentScore: [
      '😜 "One of you needs to pay more attention—coffee date to catch up?"',
      '💘 "Close enough to keep the spark alive! Time to trade a few more secrets!"',
      '😉 "Someone clearly studied harder for this love quiz!"',
    ],
  },

  friend: {
    perfectBoth: [
      '🏆🔥 "8/8 BOTH?! Bestie telepathy unlocked—you two share one single brain cell!"',
      '👑✨ "Unbeatable duo! Full marks on both sides—certified day-ones for life!"',
    ],
    sameScore: [
      '😂 "Same score, same vibe! Bestie telepathy is 100% real!"',
      '🔥 "Certified day-ones! You two know each other way too well!"',
      '🫶 "Not just friends—chosen family energy right here!"',
      '✨ "Matching scores! Nobody else gets your chaos like this!"',
      '🎉 "10/10 chaos, 10/10 friendship! You actually listen to each other!"',
      '🤝 "Two legends, one wavelength—never split this duo up!"',
    ],
    differentScore: [
      '👀 "Uh oh... somebody in this friendship owes the other one momos!"',
      '😜 "One of you needs to pay more attention during late-night gossip sessions!"',
      '🤣 "Friendship still intact, just need a quick memory refresh!"',
    ],
  },

  family: {
    perfectBoth: [
      '🏆🏡 "8/8 BOTH! Ultimate family bond—you two know every single detail!"',
      '💛✨ "Full marks on both sides! Love and understanding run deep in this home!"',
    ],
    sameScore: [
      '🏡 "Same roots, same wavelength! You truly know each other by heart!"',
      '💛 "Family goals! Matching scores and endless good memories!"',
      '🌟 "No matter what, you two always pay attention to the little things!"',
      '🤗 "Tight bond, identical score! Love runs deep in this family!"',
      '💐 "You don\'t just share a family—you genuinely understand each other!"',
      '😊 "Same score, double the smiles! Nothing beats a bond like yours!"',
    ],
    differentScore: [
  '😄 "Time for a family chai session to catch up on each other\'s favourites!"',
  '💛 "Different scores, same love—now you know a few new things about each other!"',
  '😜 "One of you clearly pays closer attention at the dinner table!"',
],
  },
};

function seededIndex(seedString, length) {
  let hash = 0;
  for (let i = 0; i < seedString.length; i += 1) {
    hash = (hash * 31 + seedString.charCodeAt(i)) >>> 0;
  }
  return hash % length;
}

export function getResultOutcome(category, scoreA, scoreB, roomId = 'room') {
  const pool = RESULT_MESSAGES[category] || RESULT_MESSAGES.couple;

  if (scoreA === 8 && scoreB === 8) {
    return {
      type: 'perfect',
      badge: '😊🎉',
      headline: 'Perfect 8/8 Match!',
      message: pool.perfectBoth[seededIndex(roomId, pool.perfectBoth.length)],
    };
  }

  if (scoreA === scoreB) {
    return {
      type: 'same',
      badge: '😊',
      headline: 'Same Score! Totally In Sync!',
      message: pool.sameScore[seededIndex(roomId, pool.sameScore.length)],
    };
  }

  return {
    type: 'different',
    badge: '😜',
    headline: 'Results Are In!',
    message: pool.differentScore[seededIndex(roomId, pool.differentScore.length)],
  };
}
