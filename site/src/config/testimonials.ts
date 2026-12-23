// Client testimonials. Story text is the client's own wording: do not reword it.
// `name` stays empty until the client confirms how they want to be credited.
export interface Testimonial {
  id: string;
  name: string;
  coaching: string;
  quote: string;
  weight: [string, string];
  bodyFat: [string, string];
  time: string;
  pose: string;
  extraPhoto?: { file: string; alt: string };
  story: string[];
}

export const testimonials: Testimonial[] = [
  {
    id: 'client1',
    name: '',
    coaching: 'In-person, then online coaching',
    quote: 'He genuinely wants to see you succeed and gives you the tools to do so.',
    weight: ['158', '122'],
    bodyFat: ['25.8%', '18.6%'],
    time: '4 months',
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
    weight: ['260', '205'],
    bodyFat: ['25%', '12%'],
    time: 'First 8 months',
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
