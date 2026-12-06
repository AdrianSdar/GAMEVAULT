//The data of the different games. Each game has an id, title, year, genre, rating, hours, image, alt, summary, review and screenshots.

export const games = [
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    year: 2018,
    genre: "open world",
    rating: 5.0,
    hours: 62,
    image: "rdr2.jpg",
    alt: "Arthur Morgan",
    summary: "Red Dead Redemption 2 is a 2018 open-world Western action-adventure game developed by Rockstar Games. Serving as a prequel to the 2010 original, it is set in a fictionalized United States in 1899 during the decline of the Wild West.",
    review: "One of the best games ever made behind GTA 6. The story is a 10/10, characters 10/10 and the gameplay 10/10. Perfect in every way.",
    screenshots: [ { src: "rdr2-screenshot.jpg", alt: "Arthur Morgan sitting on a horse" } ]
  },

  {
    id: "gta5",
    title: "Grand Theft Auto V",
    year: 2013,
    genre: "open world",
    rating: 5.0,
    hours: 118,
    image: "gta5.png",
    alt: "Grand Theft Auto V cover",
    summary: "Grand Theft Auto V is a 2013 open-world action-adventure game developed by Rockstar North and published by Rockstar Games. Set in the fictional Southern California state of San Andreas (centered on the Los Angeles-inspired city of Los Santos), it satirizes modern American culture while delivering a blockbuster crime story.",
    review: "GTA 5 is a masterpiece. The big amount of action and content throughout the whole story and the side activities is truly something that makes this game a must play.",
    screenshots: [ { src: "gta5-screenshot.jpg", alt: "Franklin Clinton in Los Santos" }, { src: "gta5-screenshot-2.jpg", alt: "Franklin Clinton blowing up a motel"} ]
  },

  {
    id: "cs2",
    title: "Counter-Strike 2",
    year: 2023,
    genre: "shooter",
    rating: 4.0,
    hours: 691,
    image: "cs2.jpg",
    alt: "Counter-Strike 2 cover",
    summary: "Counter-Strike 2 (CS2) is a 2023 free-to-play multiplayer tactical first-person shooter developed and published by Valve. Released on PC as a direct upgrade replacing Counter-Strike: Global Offensive (CS:GO), it rebuilds the long-running competitive shooter on the Source 2 engine.",
    review: "A great game if you are into competetive shooters. The game is very hard to learn in the beginning but once you get the grip of it, it is a very fun game. On the contrary some players are really toxic in competitive matches which some people may not like. Overall a great game.",
    screenshots: [ { src: "cs2-screenshot.jpg", alt: "Group of terrorists in CS2" }]
  }
];