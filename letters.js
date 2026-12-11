/**
 * Christmas Letters Configuration — For Eli
 * Edit any letter, title, signature, or music path below anytime.
 */
window.CHRISTMAS_CONFIG = {
  recipientName: "For Eli",
  senderName: "— a friend",
  welcomeBadge: "WINTER · CHRISTMAS EVE",
  welcomeSubtitle:
    "Beneath the quiet snow and the warm lights of this tree, I tucked six small letters for you. Open each envelope whenever you're ready.",
  welcomeButton: "Open the Letters",
  treeHeader: "Letters Beneath the Snow",
  treeHint: "Tap any envelope on the tree to break the seal",
  allReadMessage: "You opened all of them — Merry Christmas, Eli.",

  // Background music file path (place your MP3 in the /music folder as bgm.mp3)
  musicSrc: "music/bgm.mp3",
  musicVolume: 0.45,

  // Notificator API settings for the "Write Back" message dialog
  notificator: {
    endpoint: "https://notificator.ir/api/v1/send",
    token: "LIKksUImNaODjuCl3IN0w48fElVLKSHVYTHc1s6u"
  },

  // Six letters placed on the snow-dusted pine branches
  letters: [
    {
      id: 1,
      numeral: "01",
      badge: "Letter I",
      title: "A Little World of Your Own",
      date: "Christmas Eve",
      theme: "ivory",
      position: { x: 50, y: 36 },
      rotation: -4,
      body: `Hey Eli,

Not many people actually have their own quiet little universe inside them — made of late-night songs, half-remembered dreams, and stories that stick around long after the last page. You're definitely one of them.

Just wanted to kick off this winter night by saying how rare that is. Knowing someone whose mind feels more like a peaceful world than just everyday noise is honestly refreshing. Never lose that.`,
      signature: "Glad to know you"
    },
    {
      id: 2,
      numeral: "02",
      badge: "Letter II",
      title: "For the One Who Wishes on Stars",
      date: "Christmas Eve",
      theme: "oxblood",
      position: { x: 44.5, y: 50 },
      rotation: 5,
      body: `Eli,

For anyone who still looks up at the night sky and quietly makes a wish, winter always feels a little magical.

I don't know all the dreams you're keeping to yourself, or what you're hoping for in the year ahead — but I really hope the stars are listening. You deserve the kind of real, peaceful happiness that feels like finally arriving somewhere you've been waiting for.`,
      signature: "Hoping the stars listen"
    },
    {
      id: 3,
      numeral: "03",
      badge: "Letter III",
      title: "Like a Favorite Chapter",
      date: "Christmas Eve",
      theme: "taupe",
      position: { x: 55.5, y: 51 },
      rotation: -5,
      body: `Hey Eli,

You know that feeling when you're in the middle of a good book and hit a chapter that makes you slow down, read a line twice, and hope it doesn't end too soon? Talking with you kind of has that same vibe.

Even the simplest chats with you somehow make an ordinary day feel lighter and a little more cinematic. Most people just pass by like background noise — you're more like a page worth bookmarking.`,
      signature: "A good chapter"
    },
    {
      id: 4,
      numeral: "04",
      badge: "Letter IV",
      title: "For the Heavy Nights",
      date: "Christmas Eve",
      theme: "ivory",
      position: { x: 41, y: 66 },
      rotation: -4,
      body: `Eli,

Even the best stories have their heavy chapters — and I know the place that's supposed to feel like home doesn't always feel as calm or safe as it should. When the walls around you get too loud or the nights feel way too cold, it takes a lot of quiet strength just to keep holding everything together.

Whenever one of those nights hits, just remember you deserve peace, you deserve gentleness, and you were never meant to stay stuck somewhere that dims your light. My biggest wish for you is freedom — that soon enough you leave this place behind, spread your wings toward kinder skies, and build a quiet, sunlit life of your own where you can finally breathe easy.`,
      signature: "Wishing you wings & freedom"
    },
    {
      id: 5,
      numeral: "05",
      badge: "Letter V",
      title: "A Rhythm of Your Own",
      date: "Christmas Eve",
      theme: "slate",
      position: { x: 50.5, y: 69 },
      rotation: 3,
      body: `Hey Eli,

Something I've always thought was genuinely cool about you is the way you run your days. Your routine, your taste, and the lifestyle you've built for yourself have always looked amazing to me.

Not many people manage to keep that kind of balance and style in how they live — you really pull it off effortlessly.`,
      signature: ""
    },
    {
      id: 6,
      numeral: "06",
      badge: "Letter VI",
      title: "Under the Winter Sky",
      date: "Christmas Eve",
      theme: "oxblood",
      position: { x: 59, y: 72 },
      rotation: 5,
      body: `Hey Eli,

Merry Christmas. Hope this winter brings you real peace, great books, songs you can't stop replaying, and a warm start to the new year. May your next chapter be your best one yet.

P.S. Before you close this last envelope — maybe check your Instagram follow requests sometime. Pretty sure there are still a few poor souls standing out there in the winter cold, waiting to be let in. Just saying.`,
      signature: "Merry Christmas, Eli"
    }
  ]
};
