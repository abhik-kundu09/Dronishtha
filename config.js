const CONFIG = {

  musicVolume: 0.7,
  musicStart: 0,
  musicLength: 39,
  title: 'for you 💌',
  letter: 'read this\nwhen you are ready.',
  drones: 11000,        // number of characters (try 5000 on old phones)
  float: true,         // letters gently float after landing (set false if the phone lags)

  // `at` = seconds after the screen goes black
  notes: [
    { at: 1,    text: '🥺 Hiii babyy... still gussa hai uss baat ko leke... 💔' },
    { at: 4.2,  text: 'I am so sorryyyy bacha🥹🙏' },
    { at: 7.4,  text: 'Pweaseee maafiii my Malkinnnn.. I lovee youu Babyyyyyy! 😘💕' },
    { at: 10.6, text: 'Here is a lil something i have tried.... hehe 🎁✨' },
    { at: 13.8, text: 'You are my favourite person 💖 Abh to maaf kr dijiyee?🥺👉👈' },
    { at: 23,   text: 'MISS YOUUUU MY JAANA 😘❤️', final: true }
  ],

  photoAt: 17.5   // drones take off here (about 3.5s after the last line)
};