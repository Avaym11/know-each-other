export const CATEGORIES = [
  {
    id: 'couple',
    label: 'Couple',
    emoji: '💕',
    tagline: 'Test how well you two really know each other',
    accent: 'linear-gradient(135deg, #ff4d8d 0%, #ff8a5b 100%)',
  },
  {
    id: 'friend',
    label: 'Friend',
    emoji: '🔥',
    tagline: 'Prove your bestie telepathy is undefeated',
    accent: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
  },
  {
    id: 'family',
    label: 'Family',
    emoji: '🏡',
    tagline: 'See who actually pays attention at home',
    accent: 'linear-gradient(135deg, #f59e0b 0%, #10b981 100%)',
  },
];

export const QUESTIONS = {
  couple: [
    {
      id: 'c1',
      selfText: 'What is my favourite food?',
      partnerText: "What is {name}'s favourite food?",
      placeholder: 'e.g., Chicken Biryani, Pizza, Momos...',
      autoPool: ['Pizza', 'Biryani', 'Pasta', 'Burgers', 'Momos', 'Sushi', 'Tacos', 'Butter Chicken', 'Noodles', 'Ice Cream'],
    },
    {
      id: 'c2',
      selfText: 'What is my favourite colour?',
      partnerText: "What is {name}'s favourite colour?",
      placeholder: 'e.g., Lavender, Black, Emerald...',
      autoPool: ['Black', 'Blue', 'Red', 'Pink', 'Lavender', 'Green', 'White', 'Yellow', 'Purple', 'Maroon'],
    },
    {
      id: 'c3',
      selfText: 'What is my dream destination to travel?',
      partnerText: "What is {name}'s dream destination to travel?",
      placeholder: 'e.g., Switzerland, Bali, Paris...',
      autoPool: ['Paris', 'Switzerland', 'Bali', 'Japan', 'Maldives', 'Italy', 'Santorini', 'Iceland', 'New York', 'Goa'],
    },
    {
      id: 'c4',
      selfText: 'What is my favourite way to spend free time?',
      partnerText: "What is {name}'s favourite way to spend free time?",
      placeholder: 'e.g., Watching movies, Sleeping, Gaming...',
      autoPool: ['Watching movies', 'Listening to music', 'Sleeping', 'Gaming', 'Reading books', 'Long drives', 'Scrolling reels', 'Cooking', 'Cafe hopping'],
    },
    {
      id: 'c5',
      selfText: 'What is my biggest pet peeve?',
      partnerText: "What is {name}'s biggest pet peeve?",
      placeholder: 'e.g., Late replies, Loud chewing...',
      autoPool: ['Late replies', 'Being late', 'Loud chewing', 'Canceling plans', 'Lying', 'Slow Wi-Fi', 'Being interrupted', 'Messy rooms', 'Left on read'],
    },
    {
      id: 'c6',
      selfText: 'What is one thing that instantly makes me happy?',
      partnerText: 'What is one thing that instantly makes {name} happy?',
      placeholder: 'e.g., Surprise food, Warm hugs...',
      autoPool: ['Good food', 'Warm hugs', 'Surprise texts', 'Long drives', 'Chocolates', 'Rainy weather', 'Compliments', 'Coffee', 'Cute puppies'],
    },
    {
      id: 'c7',
      selfText: 'What kind of gifts do I like the most?',
      partnerText: 'What kind of gifts does {name} like the most?',
      placeholder: 'e.g., Handwritten letters, Perfumes...',
      autoPool: ['Handwritten letters', 'Perfumes', 'Flowers', 'Sneakers', 'Jewelry', 'Tech gadgets', 'Surprise trips', 'Hoodies', 'Personalized gifts'],
    },
    {
      id: 'c8',
      selfText: 'What is my favourite type of music?',
      partnerText: "What is {name}'s favourite type of music?",
      placeholder: 'e.g., Romantic Bollywood, Lo-fi, Pop...',
      autoPool: ['Pop', 'Lo-fi chill', 'Romantic melodies', 'Hip-hop / Rap', 'Indie', 'Rock', '90s Throwbacks', 'EDM / Party', 'Classical'],
    },
  ],

  family: [
    {
      id: 'fam1',
      selfText: 'What is my most-used word or phrase?',
      partnerText: "What is {name}'s most-used word or phrase?",
      placeholder: 'e.g., "Just 5 minutes!", "Seriously?"...',
      autoPool: ['Just 5 minutes!', 'Wait a second', 'Seriously?', 'I told you so', 'Let it be', 'Where is my phone?', 'Okay fine', 'No way!'],
    },
    {
      id: 'fam2',
      selfText: 'What is my favourite childhood memory?',
      partnerText: "What is {name}'s favourite childhood memory?",
      placeholder: 'e.g., Summer vacations at grandparents...',
      autoPool: ['Summer vacations', 'Festival celebrations', 'Family road trips', 'Playing in the rain', 'Birthday parties', 'School picnics', 'Evening cricket', 'Grandparents house'],
    },
    {
      id: 'fam3',
      selfText: 'What is my favourite food?',
      partnerText: "What is {name}'s favourite food?",
      placeholder: 'e.g., Homemade Dal Chawal, Biryani...',
      autoPool: ['Biryani', 'Pizza', 'Home-cooked thali', 'Masala Dosa', 'Paneer Tikka', 'Noodles', 'Chole Bhature', 'Pasta', 'Sweets & Desserts'],
    },
    {
      id: 'fam4',
      selfText: 'What is my favourite colour?',
      partnerText: "What is {name}'s favourite colour?",
      placeholder: 'e.g., Blue, Green, White...',
      autoPool: ['Blue', 'Black', 'White', 'Green', 'Red', 'Yellow', 'Pink', 'Orange', 'Purple', 'Maroon'],
    },
    {
      id: 'fam5',
      selfText: 'What is my favourite hobby?',
      partnerText: "What is {name}'s favourite hobby?",
      placeholder: 'e.g., Cooking, Photography, Cricket...',
      autoPool: ['Cooking', 'Reading', 'Gardening', 'Traveling', 'Photography', 'Watching movies', 'Listening to music', 'Playing sports', 'Drawing / Painting'],
    },
    {
      id: 'fam6',
      selfText: 'What makes me angry quickly?',
      partnerText: 'What makes {name} angry quickly?',
      placeholder: 'e.g., Waking me up early, Messy room...',
      autoPool: ['Waking up early', 'Disrespect', 'Messy rooms', 'Lying', 'Not picking up calls', 'Running late', 'Skipping meals', 'Leaving lights on'],
    },
    {
      id: 'fam7',
      selfText: 'What is my biggest dream in life?',
      partnerText: "What is {name}'s biggest dream in life?",
      placeholder: 'e.g., Travel the world, Build a dream home...',
      autoPool: ['Travel the world', 'Build a dream house', 'Start a business', 'Financial freedom', 'Make family proud', 'Retire early', 'Buy a dream car', 'Live peacefully'],
    },
    {
      id: 'fam8',
      selfText: 'What is the one thing I cannot live without?',
      partnerText: 'What is the one thing {name} cannot live without?',
      placeholder: 'e.g., Morning chai, My phone, Music...',
      autoPool: ['Morning chai', 'Coffee', 'My phone', 'Music', 'Wi-Fi', 'Family', 'Good sleep', 'Snacks', 'AC / Fan'],
    },
  ],

  friend: [
    {
      id: 'fr1',
      selfText: 'What is my dream travel destination?',
      partnerText: "What is {name}'s dream travel destination?",
      placeholder: 'e.g., Ladakh, Goa, Tokyo...',
      autoPool: ['Goa', 'Ladakh', 'Tokyo', 'Bali', 'Switzerland', 'Dubai', 'Thailand', 'Manali', 'Europe', 'Maldives'],
    },
    {
      id: 'fr2',
      selfText: 'What is my biggest fear?',
      partnerText: "What is {name}'s biggest fear?",
      placeholder: 'e.g., Heights, Spiders, Ghosts...',
      autoPool: ['Heights', 'Ghosts / Dark', 'Lizards / Insects', 'Public speaking', 'Deep water', 'Being alone', 'Failure', 'Snakes', 'Losing my phone'],
    },
    {
      id: 'fr3',
      selfText: 'What is my favourite food?',
      partnerText: "What is {name}'s favourite food?",
      placeholder: 'e.g., Momos, Biryani, Fries...',
      autoPool: ['Momos', 'Pizza', 'Biryani', 'Burgers', 'Shawarma', 'Pani Puri', 'Maggi', 'Fried Chicken', 'Pasta', 'Chilli Potato'],
    },
    {
      id: 'fr4',
      selfText: 'What is my favourite colour?',
      partnerText: "What is {name}'s favourite colour?",
      placeholder: 'e.g., Black, Neon Green, Sky Blue...',
      autoPool: ['Black', 'Blue', 'Red', 'Green', 'Purple', 'White', 'Yellow', 'Pink', 'Grey', 'Orange'],
    },
    {
      id: 'fr5',
      selfText: 'What is my hobby?',
      partnerText: "What is {name}'s hobby?",
      placeholder: 'e.g., Gaming, Editing reels, Cricket...',
      autoPool: ['Gaming', 'Photography', 'Music', 'Sketching', 'Cricket / Football', 'Binge-watching', 'Gym / Fitness', 'Cooking', 'Coding'],
    },
    {
      id: 'fr6',
      selfText: 'Role in the friend group?',
      partnerText: "What is {name}'s role in the friend group?",
      placeholder: 'e.g., The Therapist, The Comedian...',
      autoPool: ['The Planner', 'The Comedian', 'The Therapist', 'Always Late', 'The Quiet One', 'The Chaos Starter', 'The Mom / Dad', 'The Photographer'],
    },
    {
      id: 'fr7',
      selfText: 'What is my fav cartoon?',
      partnerText: "What is {name}'s fav cartoon?",
      placeholder: 'e.g., Shinchan, Doraemon, Ben 10...',
      autoPool: ['Shinchan', 'Doraemon', 'Tom & Jerry', 'Ben 10', 'Oggy and the Cockroaches', 'Pokemon', 'Dragon Ball Z', 'SpongeBob', 'Chhota Bheem'],
    },
    {
      id: 'fr8',
      selfText: 'What is my most-used emoji?',
      partnerText: "What is {name}'s most-used emoji?",
      placeholder: 'e.g., 💀, 😭, 😂, 🔥...',
      autoPool: ['😂', '💀', '😭', '🔥', '❤️', '🙏', '✨', '🤡', '🫶', '😎'],
    },
  ],
};

export function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateAutoDistractors(question, correctAnswer) {
  const normalized = (correctAnswer || '').trim().toLowerCase();
  const candidates = question.autoPool.filter(
    (item) => item.trim().toLowerCase() !== normalized
  );
  const picked = shuffleArray(candidates).slice(0, 3);
  while (picked.length < 3) {
    picked.push(`Option ${picked.length + 2}`);
  }
  return picked;
}
