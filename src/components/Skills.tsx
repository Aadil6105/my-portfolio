import {
    FaShieldAlt,
    FaBug,
    FaDatabase,
    FaNetworkWired,
    FaCode,
    FaCogs,
  } from 'react-icons/fa';
  
  import styles from '../styles/Skills.module.css';
  
  const skills = [
    { icon: <FaCode />, name: ' Python (Flask/FastAPI) & React' },
    { icon: <FaDatabase />, name: ' MongoDB & Database Management' },
    { icon: <FaShieldAlt />, name: ' Ethical Hacking & Reconnaissance' },
    { icon: <FaBug />, name: ' Vulnerability Assessment & Pen Testing' },
    { icon: <FaNetworkWired />, name: ' Network Scanning & Enumeration' },
    { icon: <FaCogs />, name: ' RESTful APIs & Web App Security' },
  ];
  
  const Skills = () => {
    return (
      <section
        id="skills"
        className={styles.skills}
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-easing="ease-out-cubic"
      >
        <h2 className={styles.heading}>Skills</h2>
        <ul className={styles.skillList}>
          {skills.map((skill, idx) => (
            <li key={idx} className={styles.skillItem}>
              <span className={styles.icon}>{skill.icon}</span>
              {skill.name}
            </li>
          ))}
        </ul>
      </section>
    );
  };
  
  export default Skills;