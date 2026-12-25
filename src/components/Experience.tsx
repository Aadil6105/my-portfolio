import styles from '../styles/Experience.module.css';

const Experience = () => {
  return (
    <section id="experience" className={styles.experience} data-aos="fade-up">
      <h2 className={styles.heading}>Experience</h2>
      <div className={styles.timeline}>

        <div className={styles.item}>
          <h3>Cybersecurity Intern</h3>
          <p><strong>Organization:</strong> Defence Research and Development Organisation (DRDO), Hyderabad</p>
          <p><strong>Duration:</strong> July 2025 – September 2025</p>
          <p>
            Performed manual and automated penetration testing, source code security audits, and network vulnerability assessments across internal web infrastructures.
          </p>
        </div>

        <div className={styles.item}>
          <h3>Cyber Security Virtual Internship</h3>
          <p><strong>Platform:</strong> Palo Alto Networks</p>
          <p><strong>Duration:</strong> September 2023 – November 2023</p>
          <p>
            Completed intensive training in core cybersecurity concepts, network security, and threat detection using Palo Alto’s security platforms and tools.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Experience;