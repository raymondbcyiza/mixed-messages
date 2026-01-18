// Mixed Messages - Random Inspirational Quote Generator

// Arrays containing different message components
const subjects = [
    'Success',
    'Happiness',
    'Wisdom',
    'Courage',
    'Dreams',
    'Knowledge',
    'Growth',
    'Adventure',
    'Peace',
    'Innovation'
  ];
  
  const actions = [
    'comes to those who',
    'is found when you',
    'begins when you',
    'grows as you',
    'happens when you',
    'emerges when you',
    'starts when you',
    'blooms when you'
  ];
  
  const outcomes = [
    'embrace the unknown',
    'believe in yourself',
    'take the first step',
    'face your fears',
    'learn from failure',
    'stay curious',
    'persist through challenges',
    'trust the process',
    'follow your passion',
    'help others succeed'
  ];
  
  const endings = [
    'Keep moving forward!',
    'The journey is worth it.',
    'You\'ve got this!',
    'Believe in your potential.',
    'Every day is a new opportunity.',
    'Your time is now.',
    'Make it happen!',
    'The best is yet to come.'
  ];
  
  // Function to get random element from array
  const getRandomElement = (arr) => {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
  };
  
  // Function to generate random message
  const generateMessage = () => {
    const subject = getRandomElement(subjects);
    const action = getRandomElement(actions);
    const outcome = getRandomElement(outcomes);
    const ending = getRandomElement(endings);
    
    return `${subject} ${action} ${outcome}. ${ending}`;
  };
  
  // Generate and display message
  const randomMessage = generateMessage();
  console.log('\n💫 Your Inspirational Message 💫');
  console.log('━'.repeat(50));
  console.log(randomMessage);
  console.log('━'.repeat(50));
  console.log('\nRun the program again for a new message!\n');