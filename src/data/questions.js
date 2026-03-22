// Each answer has a `scores` object mapping persona IDs to point values.
// The persona with the highest total wins.

export const questions = [
  {
    id: 1,
    text: 'Your group chat is spiraling at 11pm. What is your move?',
    subtext: 'Choose wisely. Or don\'t. Honestly we already know.',
    answers: [
      {
        text: 'Send four voice notes in a row. Nobody asked. You do it anyway.',
        scores: { kanye: 3, trump: 2, tate: 1 },
      },
      {
        text: 'Screenshot everything. Forward it to your people. Formulate a response by 6am.',
        scores: { putin: 3, xi: 2, kimjongun: 1 },
      },
      {
        text: 'Post one cryptic sentence. Go offline. Let them cook.',
        scores: { doja: 3, musk: 2 },
      },
      {
        text: 'React with a thumbs up. Ignore all context. Do whatever you were going to do anyway.',
        scores: { boris: 3, berlusconi: 2 },
      },
    ],
  },

  {
    id: 2,
    text: 'Someone publicly disagrees with you. What happens next?',
    subtext: 'Be honest. This is a safe space. Sort of.',
    answers: [
      {
        text: 'Call it a witch hunt. Start a fundraiser about it. Make hats.',
        scores: { trump: 3, tate: 2 },
      },
      {
        text: 'Reply on the platform you own at 2am. Deny it was targeted.',
        scores: { musk: 3, boris: 1 },
      },
      {
        text: 'Release a project. The project addresses everything. Indirectly.',
        scores: { kanye: 3, doja: 2 },
      },
      {
        text: 'The disagreement does not persist. You don\'t discuss how.',
        scores: { putin: 3, xi: 3, kimjongun: 2 },
      },
    ],
  },

  {
    id: 3,
    text: 'You\'re asked to describe your leadership style. You say:',
    subtext: 'No wrong answers. Several very revealing ones.',
    answers: [
      {
        text: '"Loud, results-focused, incredibly popular, everyone says so."',
        scores: { trump: 3, tate: 2 },
      },
      {
        text: '"Disruptive. Visionary. Technically profitable, net positive, long-term view."',
        scores: { musk: 3, kanye: 1 },
      },
      {
        text: '"Quiet dominance. People tend to align with my vision. Naturally."',
        scores: { putin: 3, xi: 2, kimjongun: 2 },
      },
      {
        text: '"I just keep showing up and somehow it all comes together."',
        scores: { boris: 3, berlusconi: 2, doja: 1 },
      },
    ],
  },

  {
    id: 4,
    text: 'You\'ve got a free Saturday. You\'re spending it:',
    subtext: 'Your hobbies say everything about you. Everything.',
    answers: [
      {
        text: 'Posting about your net worth from a gold-plated room.',
        scores: { trump: 3, tate: 2, berlusconi: 1 },
      },
      {
        text: 'Announcing a new company. Possibly two. One is space-related.',
        scores: { musk: 3 },
      },
      {
        text: 'Making art that will not be understood for at least 200 years.',
        scores: { kanye: 3, doja: 2 },
      },
      {
        text: 'Being photographed doing something historically symbolic and shirtless.',
        scores: { putin: 3, kimjongun: 2, xi: 1 },
      },
    ],
  },

  {
    id: 5,
    text: 'Describe your fashion philosophy in one sentence.',
    subtext: 'Style is a weapon. Use it accordingly.',
    answers: [
      {
        text: '"Gold. Loud logo. The largest thing in any room."',
        scores: { trump: 3, berlusconi: 2 },
      },
      {
        text: '"Avant-garde. Confusing. They\'ll understand it eventually."',
        scores: { kanye: 3, doja: 2 },
      },
      {
        text: '"A tailored uniform that projects the inevitability of my continued presence."',
        scores: { putin: 3, xi: 2, kimjongun: 2 },
      },
      {
        text: '"Whatever was nearest. Still better than your outfit."',
        scores: { boris: 3, tate: 1, musk: 1 },
      },
    ],
  },

  {
    id: 6,
    text: 'You get cancelled. How does this go?',
    subtext: 'Hypothetically. For research purposes.',
    answers: [
      {
        text: 'Merchandise is live within 72 hours. The merch sells well.',
        scores: { trump: 3, tate: 2 },
      },
      {
        text: 'Post something even more unhinged. Somehow still standing.',
        scores: { musk: 3, kanye: 2 },
      },
      {
        text: 'Log off for 48 hours. Return like absolutely nothing happened.',
        scores: { doja: 3, boris: 2 },
      },
      {
        text: 'The cancellation attempt is itself cancelled. You control the context.',
        scores: { putin: 3, xi: 3, kimjongun: 3 },
      },
    ],
  },

  {
    id: 7,
    text: 'Someone asks your opinion on a topic you know nothing about.',
    subtext: 'Confidence is a skill. For some of you, it is your only skill.',
    answers: [
      {
        text: 'Share it loudly and at length. Correct the experts present.',
        scores: { trump: 3, tate: 2 },
      },
      {
        text: 'Give a technically true statement that sounds absolutely insane.',
        scores: { musk: 3, boris: 2 },
      },
      {
        text: 'Pivot to a 20-minute vision for the future of humanity.',
        scores: { kanye: 3, musk: 1 },
      },
      {
        text: 'Smile slowly. Say something minimal. Mean significantly more.',
        scores: { putin: 3, xi: 3, kimjongun: 2 },
      },
    ],
  },

  {
    id: 8,
    text: 'Your relationship with the truth is best described as:',
    subtext: 'The test results are back. They are not great.',
    answers: [
      {
        text: '"The truth is whatever I say with sufficient confidence and volume."',
        scores: { trump: 3, tate: 2, berlusconi: 1 },
      },
      {
        text: '"The truth is a hypothesis I\'m live-testing on social media."',
        scores: { musk: 3, boris: 2 },
      },
      {
        text: '"The truth is spiritual. It cannot be audited."',
        scores: { kanye: 3, doja: 1 },
      },
      {
        text: '"The truth is what we collectively agree it is. I facilitate the agreement."',
        scores: { putin: 3, xi: 3, kimjongun: 2 },
      },
    ],
  },

  {
    id: 9,
    text: 'Pick a power move. Be honest about which one you\'d actually do.',
    subtext: 'This is not a judgement. It is absolutely a judgement.',
    answers: [
      {
        text: 'Announce something massive, generate enormous coverage, never follow up.',
        scores: { trump: 3, boris: 2 },
      },
      {
        text: 'Acquire an institution, immediately rename it, change the rules.',
        scores: { musk: 3, berlusconi: 2 },
      },
      {
        text: 'Interrupt someone\'s historic moment. Make it about yourself. Survive.',
        scores: { kanye: 3, doja: 2 },
      },
      {
        text: 'Appear on state television looking extremely calm about something extremely serious.',
        scores: { putin: 3, kimjongun: 3, xi: 2 },
      },
    ],
  },

  {
    id: 10,
    text: 'How do you want to be remembered?',
    subtext: 'Final question. Make it count. Or don\'t. You probably won\'t.',
    answers: [
      {
        text: 'As the greatest. The best. Nobody — and they mean nobody — did it better.',
        scores: { trump: 3, tate: 2, kimjongun: 1 },
      },
      {
        text: 'As the person who tried to put humanity on Mars and tweeted too much along the way.',
        scores: { musk: 3 },
      },
      {
        text: 'As a misunderstood creative genius who was absolutely right all along.',
        scores: { kanye: 3, doja: 2 },
      },
      {
        text: 'As inevitable.',
        scores: { putin: 3, xi: 3, kimjongun: 2, berlusconi: 1 },
      },
    ],
  },
];
