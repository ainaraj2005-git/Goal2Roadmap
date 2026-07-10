/**
 * roadmaps.js - AI Roadmap Data
 * Contains the roadmap database with predefined learning paths
 */

const roadmapDatabase = [
  {
    // Web Development / Full Stack
    keywords: ['web', 'developer', 'full stack', 'frontend', 'backend', 'javascript', 'react', 'node', 'angular', 'vue'],
    steps: [
      { title: 'HTML & CSS Fundamentals', days: 5, hoursPerDay: 3 },
      { title: 'JavaScript Core Concepts', days: 7, hoursPerDay: 4 },
      { title: 'Frontend Framework (React)', days: 10, hoursPerDay: 4 },
      { title: 'Backend Development (Node.js)', days: 8, hoursPerDay: 3.5 },
      { title: 'Database & API Integration', days: 6, hoursPerDay: 3 },
      { title: 'Full Stack Project Build', days: 12, hoursPerDay: 5 }
    ]
  },
  {
    // Data Science & Machine Learning
    keywords: ['data', 'science', 'analytics', 'machine learning', 'ml', 'python', 'statistics', 'ai', 'artificial'],
    steps: [
      { title: 'Python Programming', days: 8, hoursPerDay: 4 },
      { title: 'Statistics & Mathematics', days: 6, hoursPerDay: 3 },
      { title: 'Data Visualization', days: 5, hoursPerDay: 3 },
      { title: 'Machine Learning Fundamentals', days: 10, hoursPerDay: 4 },
      { title: 'Deep Learning Specialization', days: 8, hoursPerDay: 4 },
      { title: 'End-to-End ML Project', days: 14, hoursPerDay: 5 }
    ]
  },
  {
    // UI/UX Design
    keywords: ['ui', 'ux', 'design', 'figma', 'prototyping', 'user experience', 'user interface', 'product design'],
    steps: [
      { title: 'Design Principles & Theory', days: 5, hoursPerDay: 3 },
      { title: 'Design Tools (Figma/Sketch)', days: 6, hoursPerDay: 3.5 },
      { title: 'User Research & Personas', days: 5, hoursPerDay: 2.5 },
      { title: 'Wireframing & Prototyping', days: 7, hoursPerDay: 4 },
      { title: 'Design Systems & UI Kits', days: 6, hoursPerDay: 3 },
      { title: 'Portfolio Projects', days: 10, hoursPerDay: 4.5 }
    ]
  },
  {
    // Android / Mobile Development
    keywords: ['android', 'mobile', 'app', 'kotlin', 'java', 'flutter', 'react native', 'ios', 'swift'],
    steps: [
      { title: 'Programming Fundamentals', days: 6, hoursPerDay: 3 },
      { title: 'Mobile Platform Basics', days: 8, hoursPerDay: 4 },
      { title: 'UI/UX for Mobile Apps', days: 5, hoursPerDay: 3 },
      { title: 'API Integration & Database', days: 7, hoursPerDay: 3.5 },
      { title: 'Testing & Deployment', days: 6, hoursPerDay: 3 },
      { title: 'Complete App Development', days: 12, hoursPerDay: 5 }
    ]
  },
  {
    // Cybersecurity
    keywords: ['cyber', 'security', 'hacking', 'network', 'ethical', 'pentest', 'information security'],
    steps: [
      { title: 'Networking Fundamentals', days: 6, hoursPerDay: 3 },
      { title: 'Operating Systems & Linux', days: 5, hoursPerDay: 3 },
      { title: 'Security Foundations', days: 7, hoursPerDay: 4 },
      { title: 'Ethical Hacking & Pentesting', days: 10, hoursPerDay: 4 },
      { title: 'Cryptography & PKI', days: 6, hoursPerDay: 3 },
      { title: 'Security Certification Prep', days: 8, hoursPerDay: 4 }
    ]
  },
  {
    // Cloud Computing / DevOps
    keywords: ['cloud', 'devops', 'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'infrastructure'],
    steps: [
      { title: 'Linux & Scripting', days: 5, hoursPerDay: 3 },
      { title: 'Cloud Platform Fundamentals', days: 7, hoursPerDay: 4 },
      { title: 'Containerization with Docker', days: 6, hoursPerDay: 3.5 },
      { title: 'Orchestration (Kubernetes)', days: 8, hoursPerDay: 4 },
      { title: 'CI/CD Pipelines', days: 6, hoursPerDay: 3 },
      { title: 'Infrastructure as Code', days: 8, hoursPerDay: 4 }
    ]
  }
];

/**
 * AI function to get roadmap based on user's goal
 * @param {string} goal - User's learning goal
 * @returns {Array} - Array of steps [{title, days, hoursPerDay}]
 */
function getAIRoadmap(goal) {
  if (!goal || goal.trim() === '') {
    return getDefaultRoadmap();
  }

  const lowerGoal = goal.toLowerCase();

  // Match goal with keywords
  for (let roadmap of roadmapDatabase) {
    for (let keyword of roadmap.keywords) {
      if (lowerGoal.includes(keyword)) {
        // Return deep copy of steps
        return roadmap.steps.map(step => ({
          title: step.title,
          days: step.days,
          hoursPerDay: step.hoursPerDay
        }));
      }
    }
  }

  // No match found - return generic roadmap
  return getDefaultRoadmap();
}

/**
 * Generic default roadmap
 */
function getDefaultRoadmap() {
  return [
    { title: 'Foundation & Core Concepts', days: 6, hoursPerDay: 3 },
    { title: 'Intermediate Topics', days: 8, hoursPerDay: 4 },
    { title: 'Advanced Concepts', days: 8, hoursPerDay: 3.5 },
    { title: 'Practical Application & Projects', days: 12, hoursPerDay: 4 },
    { title: 'Review & Portfolio Building', days: 4, hoursPerDay: 2.5 }
  ];
}

// Make functions globally accessible
window.roadmapDatabase = roadmapDatabase;
window.getAIRoadmap = getAIRoadmap;
window.getDefaultRoadmap = getDefaultRoadmap;