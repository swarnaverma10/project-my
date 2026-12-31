import photoStream from '../../Snapchat-1111543251.jpg';
import photoGolden from '../../Snapchat-1245912077.jpg';
import photoWarmLight from '../../Snapchat-126089393.jpg';
import photoCozyWinter from '../../Snapchat-87977344.jpg';

/**
 * Easy-to-edit configuration for names, captions, quotes, and the letter.
 * Update any text here to personalize the entire website.
 */
export const siteConfig = {
  // Default couple names (also editable live right on the Welcome screen)
  defaultNames: {
    partnerOne: 'You',
    partnerTwo: 'Me',
  },

  // Optional custom audio file URL (e.g. "/song.mp3" inside public/).
  // Leave empty ("") to use the built-in dreamy music-box melody.
  customMusicUrl: '',

  welcome: {
    heading: 'Welcome to Our Little World ❤️',
    subtitle: 'A little place made just for us.',
    ctaLabel: 'Enter Our World',
  },

  // All 4 original personal photos imported directly without renaming or modifying
  memories: [
    {
      id: 'memory-1',
      src: photoStream,
      filename: 'Snapchat-1111543251.jpg',
      alt: 'Couple sitting together on a rock by a peaceful mountain stream',
      title: 'By the Quiet Water',
      caption: 'Slow afternoons, cold water, and the calmest kind of happy beside you.',
      dateLabel: 'Peaceful Moments',
      objectPosition: '50% 34%',
      tilt: '-2deg',
    },
    {
      id: 'memory-2',
      src: photoGolden,
      filename: 'Snapchat-1245912077.jpg',
      alt: 'Couple standing side by side smiling in warm golden sunlight',
      title: 'Golden Sunlight',
      caption: 'Ordinary days somehow turn luminous the second you smile at me.',
      dateLabel: 'Bright Days',
      objectPosition: '50% 24%',
      tilt: '1.8deg',
    },
    {
      id: 'memory-3',
      src: photoWarmLight,
      filename: 'Snapchat-126089393.jpg',
      alt: 'Couple leaning close together smiling beneath green trees in soft sunlight',
      title: 'Safe in Your Orbit',
      caption: 'Leaning close in warm light — my favorite place in the whole world.',
      dateLabel: 'Soft Magic',
      objectPosition: '50% 56%',
      tilt: '-1.5deg',
    },
    {
      id: 'memory-4',
      src: photoCozyWinter,
      filename: 'Snapchat-87977344.jpg',
      alt: 'Couple smiling warmly together in cozy winter outfits',
      title: 'Cozy Kind of Love',
      caption: 'Even the coldest days feel effortlessly warm when I am wrapped up with you.',
      dateLabel: 'Warm Hearts',
      objectPosition: '50% 30%',
      tilt: '2.1deg',
    },
  ],

  dreamDate: {
    heading: 'Our Dream Date',
    quote: 'Some places become special because of the person beside us.',
    subtitle: 'Just moonlight, quiet waves, warm lights, and nowhere else we need to be.',
    ctaLabel: 'Continue',
  },

  surprise: {
    heading: 'A Little Surprise For You ❤️',
    subtext: 'I tucked a few quiet words inside for you as the year turns.',
    buttonLabel: 'Open Your Letter ❤️',
    closeLabel: 'Fold Letter Back',
    continueLabel: 'Step Into 2027 ✨',
    letter: {
      date: 'New Year’s Eve',
      greetingPrefix: 'Dearest',
      paragraphs: [
        'As another year quietly folds into a new one, I wanted to slow down for a moment and put into words how deeply grateful I am for you. Life moves fast, days blur together, and yet somehow the moments spent with you always stay clear and bright in my memory.',
        'I love the quiet, effortless way you make ordinary days feel lighter. Whether we are sitting beside calm water doing nothing at all, catching golden sunlight on an unplanned walk, or laughing through chilly evenings wrapped up close, you turn simple hours into the kind of memories I want to keep forever.',
        'Thank you for your patience, your warmth, your honesty, and the gentle way you care — even in the smallest details you probably think no one notices. I notice them all, and they mean more to me than I can ever neatly say.',
        'You have become my comfort on hard days, my favorite laugh on good days, and the person I want to tell everything to first. Being beside you feels less like searching for something extraordinary and more like finally arriving home.',
        'For the year ahead, I wish us more slow mornings, unplanned adventures, soft evenings under quiet skies, and a hundred more small memories to look back on and smile at. Whatever 2027 brings, I am so thankful I get to walk into it holding your hand.',
      ],
      signOff: 'Always yours,',
      finalLine: 'Happy New Year, My Love! ❤️',
    },
  },

  finalScreen: {
    lineOne: 'One more year, one more beautiful journey together ❤️',
    lineTwo: 'Happy New Year 2027 ✨',
    replayLabel: 'Revisit Our World',
  },
};
