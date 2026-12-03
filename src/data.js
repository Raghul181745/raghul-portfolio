export const links = {
  github: 'https://github.com/Raghul181745',
  linkedin: 'https://www.linkedin.com/in/raghul-govindarajan-843644263/',
  email: 'raghul180307@gmail.com',
}
export const nav = [['about','About'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['research','Research'],['certifications','Certifications'],['education','Education'],['contact','Contact']]

export const skills = [
  ['Code','Programming',['Python','SQL','R (Basics)']],
  ['Server','Backend',['FastAPI','Flask','REST APIs']],
  ['Database','Databases',['MySQL','SQLite','MongoDB','Firebase','Cloud Firestore']],
  ['Brain','AI & Machine Learning',['Scikit-learn','Supervised Learning','Classification','Logistic Regression','Random Forest','Keras','PyTorch','Computer Vision','Image Preprocessing']],
  ['Chart','Data Analytics',['Pandas','Exploratory Data Analysis','Data Cleaning','Matplotlib','Seaborn','Data Visualization']],
  ['Cloud','Cloud & Tools',['AWS','Git','GitHub','GitHub Actions','Firebase']],
]

export const projects = [
  { name:'CricReplay – Cricket What-If Lab', featured:true, year:'2026', repo:'https://github.com/Raghul181745/CricReplay',
    desc:'An interactive IPL cricket analytics and what-if simulation platform built using ball-by-ball cricket data.',
    tech:['Python','Pandas','NumPy','Streamlit','Altair'],
    features:['IPL ball-by-ball data analysis','Phase-wise bowling analysis across Powerplay, Middle Overs and Death Overs','Bowler comparison and performance analytics','Over-level what-if analysis','Experimental match-impact simulations comparing original and replacement bowlers'] },
  { name:'ERP Management System', year:'2026', repo:'https://github.com/Raghul181745/ERP-Faculty.git',
    desc:'A cloud-based ERP management solution designed for educational institutions.',
    tech:['Python','FastAPI','Firebase','AWS','MySQL'],
    features:['Role-based portals for students, staff/HOD and administrators','Attendance and leave management','Assessments and learning management','REST API development','Firebase Authentication and Cloud Firestore'] },
  { name:'Timetable Optimizer', repo:'https://github.com/Raghul181745/Timetable-optimizer.git',
    desc:'A timetable management and optimization project.', tech:[], features:['Timetable management','Optimization-focused project'] },
  { name:'Cloud Resume Project', repo:'https://github.com/Raghul181745/cloud-resume-project.git',
    desc:'A cloud-focused resume project demonstrating my interest in cloud computing.', tech:['Cloud'], features:['Cloud-focused project','Reflects my interest in cloud computing'] },
  { name:'Customer Churn Prediction', year:'2025', repo:'https://github.com/Raghul181745?tab=repositories',
    desc:'A machine learning project involving exploratory data analysis and customer churn prediction.',
    tech:['Python','Pandas','Scikit-learn','Matplotlib'],
    features:['Exploratory data analysis and visualization of customer patterns','Trained and compared Logistic Regression and Random Forest classifiers'] },
  { name:'Facial Emotion Detection', year:'2025', repo:'https://github.com/Raghul181745?tab=repositories',
    desc:'A facial emotion detection project involving image preprocessing and webcam-based emotion classification.',
    tech:['Python','Keras','PyTorch','Computer Vision'],
    features:['Image preprocessing through resizing and scaling','Webcam-based facial emotion classification','Results visualized with Matplotlib and Seaborn'] },
]

export const experience = [
  { org:'Marcello Technologies', role:'Cloud Solution Developer Intern', date:'Jul 2025 – Aug 2025', loc:'Trichy (Remote)',
    pts:['Developed Python and FastAPI backend modules.','Worked with MySQL database workflows.','Developed and integrated REST APIs.','Performed API testing, debugging and deployment-related tasks.'] },
  { org:'Network Geek', role:'Data Scientist Intern', date:'Jun 2025 – Jul 2025', loc:'Chennai (On-site)',
    pts:['Used Python, Pandas and Matplotlib for data analysis.','Performed data cleaning, preprocessing, EDA and visualization.','Worked on supervised machine learning models for a customer churn prediction proof of concept.'] },
  { org:'Pondicherry University', role:'Python & Machine Learning Intern', date:'Feb 2025 – Mar 2025', loc:'Puducherry (On-site)',
    pts:['Used Python for data preprocessing.','Performed exploratory data analysis.','Developed reusable scripts for data preparation and machine learning experiments.'] },
]

export const certs = [
  ['IBM Cognitive Class',['Predictive Modeling (Machine Learning)','AI Analyst','AI Services','Data Analysis Using Python','Data Visualization Using R','IBM SPSS']],
  ['Other certifications',['AWS Cloud Practitioner Essentials','Deloitte Data Analytics – Forage','Cisco Introduction to Cybersecurity']],
]
