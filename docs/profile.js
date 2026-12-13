const profile = [
  {
    title: "About Abdul",
    tags: "who introduction yourself background overview candidate projects built tell me about abdul bari siddiqua",
    text: "I’m Abdul Bari Siddiqua, a final-year engineering student focused on AI and machine learning. My projects include business failure prediction and a tool that checks product labels for missing information.",
  },
  {
    title: "BizGuard AI",
    tags: "business failure prediction risk project machine learning ML model financial indicators evaluation data",
    text: "My final-year project, BizGuard AI, estimates business failure risk from business and financial indicators. A FastAPI backend runs XGBoost models and uses SHAP to show which inputs pushed a score up or down. The React interface lets you change inputs and compare predictions.",
    link: "https://github.com/AbdulBa4i/bizguard-ai-public"
  },
  {
    title: "Legal metrology",
    tags: "compliance regulations labels packaging project streamlit legal metrology",
    text: "My Streamlit interface checks whether packaged products carry required declarations under India’s Legal Metrology rules. It flags missing or potentially incorrect information for review."
  },
  {
    title: "Technical skills",
    tags: "skills stack programming languages frameworks libraries tools technologies databases coding",
    text: "I use Python, Java and SQL. My machine learning tools include scikit-learn, TensorFlow, Keras, pandas and NumPy. I’ve also worked with Streamlit, REST APIs, MySQL and PostgreSQL."
  },
  {
    title: "Education",
    tags: "study college degree university education graduation graduate school major AI ML",
    text: "I’m pursuing a B.E. at Anjuman Institute of Technology and Management in Bhatkal, affiliated with VTU. I expect to graduate in May 2027."
  },
  {
    title: "Coursework",
    tags: "certification course certificates training coursera deep learning",
    text: "I completed IBM’s Introduction to Deep Learning & Neural Networks with Keras through Coursera in 2026."
  },
  {
    title: "Roles of interest",
    tags: "roles looking internship internships seeking job hire hiring work opportunities career interests",
    text: "I’m looking for an internship or entry-level role in machine learning or software development. I’m especially interested in projects that use data to help people make decisions."
  },
  {
    title: "RAG Q&A Chatbot",
    tags: "chatbot rag search retrieval bm25 browser pdf offline build works architecture portfolio",
    text: "I adapted Ranga Hande’s résumé chatbot into a browser-based search demo. It ranks short passages with BM25 and shows the matching text directly. A Python tool makes a separate, offline version from a text PDF.",
    link: "https://github.com/AbdulBa4i/rag-qna-chatbot"
  }
];
if (typeof module !== "undefined") module.exports = profile;
