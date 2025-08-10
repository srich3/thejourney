export interface Milestone {
  id: string;
  title: string;
  description: string;
  whyItMatters: string;
  proofOfCompletion: string;
  order: number;
  resources?: string[];
  goals?: string[];
  courses?: string[];
  projects?: string[];
}

export const milestones: Milestone[] = [
  {
    id: 'introduction',
    title: 'Introduction — Why I\'m Doing This',
    description: 'Establish my motivation and goals for becoming an AI/ML Research Scientist. This is my public roadmap to becoming an AI/ML Research Scientist.',
    whyItMatters: 'Understanding the "why" behind this journey provides clarity, motivation, and helps maintain focus during challenging times. It\'s the foundation that everything else builds upon.',
    proofOfCompletion: 'Personal mission statement, documented goals, baseline skills assessment, and timeline for the journey. Date started.',
    order: 1,
    goals: [
      'Define clear motivation for AI/ML research',
      'Establish mission statement',
      'Assess baseline skills (coding, math, problem-solving)',
      'Set start date and timeline'
    ],
    resources: [
      'Personal reflection and goal-setting',
      'Skills self-assessment template',
      'Timeline planning tools'
    ]
  },
  {
    id: 'foundations',
    title: 'Foundations of AI/ML',
    description: 'Understand core AI concepts & terminology. Learn the fundamental concepts, history, and basic principles of artificial intelligence and machine learning.',
    whyItMatters: 'Sets conceptual foundation. A solid understanding of AI/ML fundamentals is crucial for building advanced knowledge. This includes understanding what AI can and cannot do, different types of learning, and the philosophical questions around intelligence.',
    proofOfCompletion: 'Course certificates, course notes, short explainer videos you create. Understanding of key concepts like supervised vs unsupervised learning, AI vs ML, and basic terminology.',
    order: 2,
    goals: [
      'Understand core AI concepts & terminology',
      'Learn different types of machine learning',
      'Grasp AI capabilities and limitations'
    ],
    courses: [
      'Elements of AI (University of Helsinki) - https://www.elementsofai.com/',
      'IBM SkillsBuild — AI Fundamentals - https://skillsbuild.org/',
      'Google AI Education - https://ai.google/education/'
    ],
    resources: [
      'AI For Everyone by Andrew Ng (Coursera)',
      'Introduction to AI by IBM (edX)',
      'AI Basics by Microsoft'
    ]
  },
  {
    id: 'math',
    title: 'Math for Machine Learning',
    description: 'Gain essential mathematical skills for ML research. Master the mathematical foundations: linear algebra, probability, statistics, calculus, and optimization.',
    whyItMatters: 'ML theory is math-heavy. Mathematics is the language of machine learning. Understanding linear algebra, calculus, and statistics is essential for comprehending algorithms, implementing models, and reading research papers.',
    proofOfCompletion: 'Your notes, solved problem sets, mini projects. Course certificates and ability to explain mathematical concepts in simple terms.',
    order: 3,
    goals: [
      'Master linear algebra fundamentals',
      'Understand probability and statistics',
      'Learn calculus basics',
      'Grasp optimization concepts'
    ],
    courses: [
      'Khan Academy (Linear Algebra, Probability & Stats) - https://www.khanacademy.org/',
      'MIT OCW — Mathematics for Machine Learning - https://ocw.mit.edu/',
      '3Blue1Brown Linear Algebra Series - https://www.3blue1brown.com/'
    ],
    resources: [
      'Linear Algebra Done Right by Sheldon Axler',
      'Probability and Statistics by Joe Blitzstein',
      'Calculus Made Easy by Silvanus Thompson'
    ]
  },
  {
    id: 'programming',
    title: 'Programming & Data Handling Skills',
    description: 'Become fluent in ML-focused programming. Develop proficiency in Python, data manipulation libraries, and software engineering best practices.',
    whyItMatters: 'Core skill for experiments. Programming skills are essential for implementing algorithms, conducting experiments, and building reproducible research. Data handling skills ensure you can work with real-world datasets effectively.',
    proofOfCompletion: 'GitHub repos with data cleaning & EDA (exploratory data analysis) projects. Clean code practices and familiarity with key libraries.',
    order: 4,
    goals: [
      'Master Python fundamentals',
      'Learn data manipulation libraries',
      'Develop software engineering practices',
      'Build data analysis projects'
    ],
    courses: [
      'Google\'s Python Crash Course - https://developers.google.com/edu/python',
      'Kaggle Python + Pandas micro-courses - https://www.kaggle.com/learn',
      'Real Python Tutorials - https://realpython.com/'
    ],
    resources: [
      'Python for Data Analysis by Wes McKinney',
      'Fluent Python by Luciano Ramalho',
      'Clean Code by Robert C. Martin'
    ]
  },
  {
    id: 'core-ml',
    title: 'Core Machine Learning',
    description: 'Understand ML algorithms & workflows. Master supervised and unsupervised learning algorithms, model evaluation, and practical ML workflows.',
    whyItMatters: 'Foundation for more advanced AI research. Core ML algorithms form the building blocks of more advanced techniques. Understanding when and how to use different algorithms is fundamental to becoming a competent ML practitioner.',
    proofOfCompletion: 'Interactive notebooks, performance metrics visualizations, project repositories. Implementation of algorithms and understanding of model evaluation.',
    order: 5,
    goals: [
      'Understand ML algorithms & workflows',
      'Master supervised learning',
      'Learn unsupervised learning',
      'Build practical projects'
    ],
    courses: [
      'Google\'s ML Crash Course - https://developers.google.com/machine-learning/crash-course',
      'Coursera — Machine Learning with Python (IBM) - https://www.coursera.org/',
      'Stanford CS229 - Machine Learning - http://cs229.stanford.edu/'
    ],
    projects: [
      'Classification (spam filter)',
      'Regression (house prices)',
      'Clustering (customer segmentation)'
    ],
    resources: [
      'Machine Learning by Tom Mitchell',
      'Pattern Recognition and Machine Learning by Bishop',
      'Hands-On Machine Learning by Aurélien Géron'
    ]
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning Fundamentals',
    description: 'Master neural networks & architectures. Learn neural networks, backpropagation, and modern deep learning architectures.',
    whyItMatters: 'Deep learning is the backbone of modern AI. Deep learning has revolutionized AI and is essential for modern research. Understanding neural networks and their training is crucial for staying current in the field.',
    proofOfCompletion: 'GitHub repos, confusion matrices, training curves. Implementation of neural networks and understanding of key concepts.',
    order: 6,
    goals: [
      'Master neural networks & architectures',
      'Understand backpropagation',
      'Learn modern DL frameworks',
      'Build practical projects'
    ],
    courses: [
      'DeepLearning.AI — Neural Networks & Deep Learning - https://www.deeplearning.ai/',
      'Fast.ai Practical Deep Learning - https://course.fast.ai/',
      'CS231n: Convolutional Neural Networks - http://cs231n.stanford.edu/'
    ],
    projects: [
      'Image classification',
      'Simple NLP sentiment analysis',
      'Neural network from scratch'
    ],
    resources: [
      'Deep Learning by Ian Goodfellow',
      'Neural Networks and Deep Learning by Michael Nielsen',
      'Deep Learning with Python by François Chollet'
    ]
  },
  {
    id: 'specialized',
    title: 'Specialized Areas',
    description: 'Explore key AI research domains. Dive deep into specific domains: Natural Language Processing, Computer Vision, and Reinforcement Learning.',
    whyItMatters: 'Builds niche expertise. Specialization allows you to develop expertise in areas that interest you most and where you can make significant contributions. These are the frontiers of current AI research.',
    proofOfCompletion: 'Video demos, hosted model links, project repositories. Domain-specific knowledge and practical applications.',
    order: 7,
    goals: [
      'Explore key AI research domains',
      'Choose at least 2 areas to focus on',
      'Build domain-specific projects',
      'Understand current research trends'
    ],
    courses: [
      'Stanford CS231n (Computer Vision) - http://cs231n.stanford.edu/',
      'Hugging Face NLP Course - https://huggingface.co/course',
      'David Silver\'s RL Course - http://www0.cs.ucl.ac.uk/staff/d.silver/web/Teaching.html'
    ],
    projects: [
      'Object detector (Computer Vision)',
      'Chatbot (NLP)',
      'Game-playing RL agent (Reinforcement Learning)'
    ],
    resources: [
      'Computer Vision: Algorithms and Applications by Szeliski',
      'Speech and Language Processing by Jurafsky & Martin',
      'Reinforcement Learning: An Introduction by Sutton & Barto'
    ]
  },
  {
    id: 'research-skills',
    title: 'Research Skills & Paper Reading',
    description: 'Read, understand, and critique AI research papers. Develop the ability to read, understand, and critically evaluate research papers and academic literature.',
    whyItMatters: 'Research scientists must navigate cutting-edge literature. Research skills are essential for staying current with the field and identifying gaps for your own research. Paper reading is a fundamental skill that improves with practice.',
    proofOfCompletion: 'Your notes, blog posts, recorded summaries. Annotated paper collection and ability to critique research findings.',
    order: 8,
    goals: [
      'Read and understand research papers',
      'Critique methodology and results',
      'Create paper review content',
      'Build literature review skills'
    ],
    resources: [
      'How to Read a Paper by S. Keshav',
      'Papers With Code - https://paperswithcode.com/',
      'arXiv.org - https://arxiv.org/',
      'Google Scholar - https://scholar.google.com/'
    ],
    projects: [
      'Create a "paper review" blog section',
      'Summarize papers in simple terms',
      'Build annotated bibliography'
    ]
  },
  {
    id: 'independent-project',
    title: 'Independent Research Project',
    description: 'Design & execute your own AI/ML research experiment. Conduct a complete research project from problem definition to results, demonstrating end-to-end research capabilities.',
    whyItMatters: 'Shows you can lead research end-to-end. This milestone demonstrates your ability to conduct independent research, which is the core skill of a research scientist. It shows you can identify problems, design solutions, and communicate results.',
    proofOfCompletion: 'Full GitHub repo, research report, video presentation. Complete project documentation and results analysis.',
    order: 9,
    goals: [
      'Define research question',
      'Collect and preprocess data',
      'Train and test models',
      'Analyze and present results'
    ],
    resources: [
      'Research Design: Qualitative, Quantitative, and Mixed Methods Approaches by Creswell',
      'The Craft of Research by Booth, Colomb, and Williams',
      'GitHub for research collaboration'
    ],
    projects: [
      'End-to-end research project',
      'Research report and documentation',
      'Presentation of findings'
    ]
  },
  {
    id: 'publish-present',
    title: 'Publish & Present',
    description: 'Share work publicly like a true researcher. Submit research to conferences/journals and present findings to the research community.',
    whyItMatters: 'Communication is critical in research. Publishing and presenting are how research scientists contribute to the field and build their reputation. This milestone demonstrates your ability to communicate research effectively.',
    proofOfCompletion: 'Slides, video recordings, paper PDF. Submitted work and feedback from the research community.',
    order: 10,
    goals: [
      'Share work publicly',
      'Present at conferences or meetups',
      'Build research portfolio',
      'Receive community feedback'
    ],
    resources: [
      'Conference submission guidelines',
      'Presentation skills resources',
      'Academic writing guides',
      'Open source platforms (GitHub, arXiv)'
    ],
    projects: [
      'GitHub release',
      'Blog post with findings',
      'Conference or meetup presentation'
    ]
  },
  {
    id: 'final-goal',
    title: 'Final Goal — AI/ML Research Scientist',
    description: 'Demonstrate readiness through portfolio & credentials. Achieve the ultimate goal of becoming a recognized AI/ML Research Scientist with ongoing research contributions.',
    whyItMatters: 'You\'ve completed the roadmap and can showcase your growth. This represents the culmination of your journey and the beginning of your career as a research scientist. It\'s not an endpoint but a new starting point for continued growth and contribution.',
    proofOfCompletion: 'Compilation of certificates, highlight projects, summary of learning journey, updated CV. Research position and recognition in the field.',
    order: 11,
    goals: [
      'Compile complete portfolio',
      'Showcase learning journey',
      'Update professional credentials',
      'Plan next research steps'
    ],
    resources: [
      'Portfolio building guides',
      'CV/resume templates',
      'Professional networking platforms',
      'Research job boards'
    ],
    projects: [
      'Portfolio compilation',
      'Learning journey summary',
      'Professional CV update'
    ]
  }
];
