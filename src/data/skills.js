export const DIFFICULTY = (skill) => {
  const HARD = [
    "DSA","ML Algorithms","System Design","Kubernetes","Cryptography","Transformers",
    "BERT","Fine-tuning","RAG","Advanced Mathematics","ML Theory","Shader","OSCP",
    "Penetration","Solidity","RTOS","Airflow","Apache Spark",
  ];
  const EASY = [
    "HTML","Git","Excel","Markdown","Agile","Scrum","Communication","Jira",
    "Figma","Wireframing","Responsive",
  ];
  if (HARD.some((h) => skill.includes(h))) return "Hard";
  if (EASY.some((e) => skill.includes(e))) return "Easy";
  return "Medium";
};

export const HOURS = {
  Beginner:     { Easy: 10, Medium: 18, Hard: 28 },
  Intermediate: { Easy: 5,  Medium: 12, Hard: 20 },
  Advanced:     { Easy: 3,  Medium: 7,  Hard: 14 },
};

const RESOURCE_MAP = {
  "HTML & CSS":        "https://www.theodinproject.com",
  "JavaScript":        "https://javascript.info",
  "React":             "https://react.dev",
  "Node.js":           "https://nodejs.dev",
  "Python":            "https://docs.python.org/3/tutorial/",
  "SQL":               "https://sqlzoo.net",
  "Git":               "https://learngitbranching.js.org",
  "Docker":            "https://docs.docker.com/get-started/",
  "Kubernetes":        "https://kubernetes.io/docs/tutorials/",
  "TensorFlow":        "https://www.tensorflow.org/tutorials",
  "PyTorch":           "https://pytorch.org/tutorials/",
  "Power BI":          "https://learn.microsoft.com/en-us/power-bi/",
  "Linux":             "https://linuxjourney.com",
  "DSA":               "https://neetcode.io",
  "System Design":     "https://github.com/donnemartin/system-design-primer",
  "LangChain":         "https://python.langchain.com/docs/",
  "Figma":             "https://www.figma.com/resources/learn-design/",
  "Solidity":          "https://docs.soliditylang.org/",
  "AWS":               "https://aws.amazon.com/training/",
  "default":           "https://www.freecodecamp.org",
};

export const getResource = (skill) => {
  for (const key of Object.keys(RESOURCE_MAP)) {
    if (skill.includes(key)) return RESOURCE_MAP[key];
  }
  return RESOURCE_MAP.default;
};

export const WEEKS_MAP = { "1 Month": 4, "3 Months": 12, "6 Months": 24 };
export const HPD_MAP   = { "1 hr": 1, "2 hrs": 2, "3+ hrs": 3 };
