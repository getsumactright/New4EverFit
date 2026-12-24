// Client testimonials. Story text is the client's own wording: do not reword it.
// `name` stays empty until the client confirms how they want to be credited.
export interface Testimonial {
  id: string;
  name: string;
  coaching: string;
  quote: string;
  // Each stat is a single value or a [from, to] pair.
  stats: [label: string, value: string | [string, string]][];
  pose: string;
  // Three tall photos instead of the usual before-and-after pair.
  photos?: { file: string; alt: string; label: string }[];
  extraPhoto?: { file: string; alt: string };
  story: string[];
}

export const testimonials: Testimonial[] = [
  {
    id: 'client3',
    name: 'Melinda',
    coaching: 'INBA Competitor, Overall Winner',
    quote: 'Marley took me to a level I never knew was possible.',
    stats: [['First competed', 'Age 50'], ['Overall titles', '2'], ['1st places', '5']],
    pose: 'Melinda',
    photos: [
      { file: 'client3-before', alt: 'Melinda before coaching', label: 'before' },
      { file: 'client3-stage', alt: 'Melinda on stage in a competition bikini and winner’s crown', label: 'after' },
      { file: 'client3-fitness', alt: 'Melinda flexing on stage in a boxing glove and stars-and-stripes shorts', label: '' },
    ],
    story: [
  "I came to Marley with a simple goal: to get back in shape after an extended illness. I had always been physically fit, but the illness left me out of shape and eager to rebuild my strength and work out regularly again. Marley took me to a level I never knew was possible. Working with her was truly a life-changing journey.",
  "Marley’s knowledge of fitness and healthy living is extensive, and she is warm and personable. She designed a program tailored specifically to me, including workouts and macros, and adjusted it as my body responded. She watched my form closely to make sure I performed every exercise correctly. Whatever your goal, whether to tone up, lose weight, or build muscle, Marley knows how to get you there. I have watched her do it again and again: if you stay disciplined and follow her instructions, your body will look the way you want it to.",
  "Competing was never part of my plan. It had never even crossed my mind, and I hesitated at first. But with Marley’s belief in me, and knowing she would be by my side, I took the leap. At age 50, I stepped onto the stage for the first time. Over the next two years, I competed in five INBA (International Natural Bodybuilding Association) competitions, including the Pinnacle Natural Olympia, against national and international competitors, many of them years younger than me. I earned two Overall titles, five 1st-place finishes, one 2nd, and two 3rd-place finishes.",
  "I give Marley the credit for those results, and her posing coaching was a major reason for them. Her sessions were one-on-one and she was meticulous about every movement. She chose the poses that would make the biggest impact for me, taught me to walk and carry myself with confidence, and recorded me so we could review the video together and refine every detail. Not everyone is naturally graceful, but Marley knows exactly how to teach it. She is a perfectionist, and it showed. I walked into every competition feeling confident.",
  "Competition days are where Marley and her husband, Paul, shine as a team. They checked my condition to be sure I was in peak competitive shape. Marley also went with me to have each of my competition bikinis custom made, and she was backstage with me whenever possible for a final look before I walked on stage. Marley was beside me every step of the way as my trainer, posing and walking coach, wardrobe advisor, and backstage coach.",
  "A competition champion many times over, Marley brings her own experience to every client. She loves what she does, and it shows. I would not trust anyone else as my trainer and posing coach.",
  "As gratifying as the wins were, what I treasure most are the friendships, the camaraderie, the positive energy, and the memories I would never have made without her. Marley is kind-hearted, gifted, and has become a dear friend. I am forever grateful."
],
  },
  {
    id: 'client1',
    name: '',
    coaching: 'In-person, then online coaching',
    quote: 'He genuinely wants to see you succeed and gives you the tools to do so.',
    stats: [['Pounds', ['158', '122']], ['Body fat', ['25.8%', '18.6%']], ['Time', '4 months']],
    pose: 'Client flexing both arms',
    story: [
  "I began training with Paul Urciaga of 4-Ever Fit Team in January 2021. In just four months, I went from 158 pounds at 25.8% body fat to 122 pounds at 18.6% body fat. Yes, only FOUR months!",
  "I trained with Paul in person twice a week and an additional 2 to 3 days at home. He provided me with all the workouts, guidance and nutritional tools I needed to lose body fat and build lean muscle. He educated me on macros, eating well balanced meals and the importance of prioritizing protein.",
  "Paul is incredibly knowledgeable and it shows through the results of his dedicated clients. My biggest piece of advice to anyone on their fitness journey is to listen to your coach! Trust his guidance, stay consistent and put in the work.",
  "I am now training with Paul exclusively online and have gotten even leaner at 17% body fat. We’re continuing to work toward my current goal before transitioning into a lean bulk to focus on muscle growth.",
  "Whether you’re training with Paul in person or online, he genuinely wants to see you succeed and gives you the tools to do so. I cannot recommend Paul and 4-Ever Fit Team enough!"
],
  },
  {
    id: 'client2',
    name: '',
    coaching: 'Online coaching, seven years',
    quote: 'He equipped me with the knowledge and tools to make fitness a sustainable part of my lifestyle.',
    stats: [['Pounds', ['260', '205']], ['Body fat', ['25%', '12%']], ['Time', 'First 8 months']],
    pose: 'Client standing shirtless',
    extraPhoto: { file: 'client2-back', alt: 'The client’s back after coaching' },
    story: [
  "I began online coaching with Paul in 2013 and remained a client of his for seven years. To say it changed everything for me would be an understatement.",
  "Before working with Paul, I struggled with yo-yo dieting and fluctuations in my weight. I was trying to figure everything out on my own but felt like I was stuck on a hamster wheel, never making lasting progress.",
  "When I started with Paul, I weighed 260 lbs at 25% body fat. Within just eight months, I was down to 205 lbs at 12% body fat. Paul taught me how to properly track my macros, understand nutrition, and approach training with purpose. Throughout our seven years together, I went through several cutting and bulking phases, ultimately reaching 189 lbs at under 5% body fat—the leanest I had ever been and was stage ready.",
  "What I gained from Paul went far beyond my physical transformation. He equipped me with the knowledge and tools to make fitness a sustainable part of my lifestyle.",
  "Fitness is a lifelong journey, and having a knowledgeable, experienced coach in your corner can make all the difference. With over 30 years of experience in both coaching and bodybuilding, Paul brings an incredible wealth of knowledge, experience, and wisdom to his clients.",
  "Whether you’re just beginning your fitness journey or you’re a seasoned competitor looking to take your physique to the next level, I cannot recommend Paul enough. If you’re willing to put in the work, trust his guidance, and remain consistent, incredible results are possible. I’m living proof of that.",
  "Thank you, Paul, for your guidance, dedication, and the lasting impact you’ve had on my life."
],
  },
];
