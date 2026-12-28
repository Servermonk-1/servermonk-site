// Best first. Add a post by adding one entry.
//   text   exact wording of the post. Until we have it, "about" is shown instead.
//   video  its length, e.g. '0:57'
//   counts any of { replies, reposts, likes, views }, copied from the real post.
// picture: false means the post has no picture.
// Picture: drop it in src/assets/posts named after the number in the link, e.g. 2133607259221512648.jpg
// size: the picture's width / height, so the page doesn't jump while it loads.
// hidden: true keeps a post here without showing it.
export const posts = [
  {
    date: '2026-12-17',
    url: 'https://x.com/servermonk15/status/2133607259221512648',
    text: "Breaking Bad, btw.\n\nI'm currently on Season 3, and honestly, they should arrest all of you calling this the greatest series of all time. Like, how is that even possible? 😭\n\nIt's a good series, nonetheless but it doesn't deserve all the hype",
    counts: { views: '194.5K', likes: '1.2K', reposts: '128', replies: '445' },
    picture: false,
  },
  {
    date: '2026-12-24',
    url: 'https://x.com/servermonk15/status/2136142060532949490',
    // The opening of a longer post
    text: "➤ I READ TOMORROW'S NEWSPAPER\n\nNewspapers have one embarrassing habit. They show up after everything has happened. \"Team Wins Final.\" Thank you, we heard the neighbours screaming.\n\nI wanted the other paper. The one printed a little too early.\n\nThe closest I've found? YeNo. Headlines that haven't happened yet, each wearing a price tag.",
    size: '680 / 680',
    alt: "A mock newspaper called Tomorrow's Times, with YeNo market prices as headlines",
  },
  {
    date: '2026-12-05',
    url: 'https://x.com/servermonk15/status/2129248724794945546',
    text: 'Bitcoin lost $18K in 2 days. Everyone is scared of two words: "cryptography" and "quantum computing."\n\nIf you don\'t understand them, this is for you. Simple English.',
    picture: false,
  },
  {
    date: '2026-12-24',
    url: 'https://x.com/servermonk15/status/2135969682909761891',
    text: "Did you know you can turn your own argument into a market on @YeNoMarkets ?\n\nYour question. Yes or No. Let the crowd put a price on it.\n\nHere's how. Go:",
    size: '1100 / 619',
    alt: 'I knew it! Oh really? Then show me the receipt. A YeNo graphic with yes and no prices',
  },
  {
    date: '2026-12-05',
    url: 'https://x.com/servermonk15/status/2129087512266096894',
    text: 'Good morning, famz. Let\'s clear up the biggest lie going around X today: "Elon Musk crashed Bitcoin, and quantum computers can now hack your wallet."\n\nNeither one is true. Here\'s the full story.',
    picture: false,
  },
  {
    hidden: true, // its video plays in the Videos section
    date: '2026-12-25',
    url: 'https://x.com/servermonk15/status/2136331484516561293',
    text: "GM guys 🌞\n\nThe year is almost over, so let's look back at what Crynux did in 2026.\n\nThey launched mainnet in June. By December, you could make videos with it right inside ChatGPT and Claude.\n\nThat's just six months. And in between, they shipped staking, a DAO, three chains, AI Services, Chat and video generation.\n\nI've been writing about @crynuxio since March, so I put it all into one 57-second video.\n\nSound on 🔊\n\nWhich one was the biggest for you?",
    video: '0:57',
  },
  {
    hidden: true,
    date: '2026-12-18',
    url: 'https://x.com/servermonk15/status/2133794195596832910',
    // The opening of a longer post
    text: "ChatGPT reaches 1.2 billion people every week, and they make more than 3 billion images a week on it.\n\nMeanwhile, Google searches for Bitcoin fell below 2022-2023 bear market levels this year.\n\nAttention didn't leave crypto for no reason. It went where people can actually use something.\n\nSo for the past few days I tested an AI product that runs on crypto rails, to see if it holds up. It's called Crynux (@crynuxio). Here's what I found:",
    alt: 'Two images made on Crynux: a lone tree at sunset and a forest waterfall',
  },
]
