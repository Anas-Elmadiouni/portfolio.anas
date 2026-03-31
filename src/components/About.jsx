import React from 'react';

const About = () => {
    const techStack = [
        "Java", "React Native", "JavaScript", "Node.js", 
        "Angular", "PHP", "Next.js", "React"
    ];

    return (
        <section className="about-me container" id="about">
            <h2 className="section-title">À propos de moi</h2>
            <p className="about-intro">
                Développeur mobile & web fullstack passionné, je conçois des applications complètes — de l'interface utilisateur jusqu'au serveur — sur les plateformes iOS, Android et Web. Rigoureux sur la qualité, j'intègre les nouvelles technologies de test (Cypress, Playwright, Jest, tests de performance…) à chaque étape du développement pour livrer des produits fiables, robustes et performants. Mon moteur : allier créativité technique, innovation et excellence pour transformer chaque idée en solution digitale qui fonctionne vraiment.
            </p>
            <div className="skills-grid">
                <div className="skill-item">
                    <h3>Développement Mobile</h3>
                    <p>Je conçois des applications mobiles modernes et performantes, que ce soit sur iOS, Android ou en cross-platform avec des frameworks comme React Native ou Flutter. Mon objectif : des interfaces fluides, intuitives et adaptées à chaque plateforme.</p>
                </div>
                <div className="skill-item">
                    <h3>Développement Web Fullstack</h3>
                    <p>Du front-end au back-end, je maîtrise l'ensemble de la chaîne de développement web. Côté client, je travaille avec des technologies comme React, Vue.js ou Angular. Côté serveur, je m'appuie sur Node.js, Django ou encore Spring Boot, le tout connecté à des bases de données relationnelles et NoSQL.</p>
                </div>
                <div className="skill-item">
                    <h3>Test & Qualité Logicielle</h3>
                    <p>Convaincu que la qualité est non négociable, je m'appuie sur les nouvelles technologies de test pour garantir des livrables fiables et robustes :</p>
                    <ul className="test-list">
                        <li>Tests automatisés avec Cypress, Playwright ou Selenium</li>
                        <li>Tests de performance avec k6 ou JMeter</li>
                        <li>Tests unitaires & d'intégration avec Jest, Vitest, JUnit</li>
                        <li>Tests d'IA et approches basées sur les LLMs pour la génération de cas de test intelligents</li>
                    </ul>
                </div>
            </div>

            <div className="tech-stack">
                <h3>Mon Stack Technique</h3>
                <div className="tech-badges">
                    {techStack.map((tech, index) => (
                        <span key={index} className="tech-badge">{tech}</span>
                    ))}
                </div>
            </div>

            <div className="test-stack">
                <h3>Technologies de Test</h3>
                <div className="test-categories">
                    <div className="test-category">
                        <h4>E2E & Fonctionnel</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">Playwright</span>
                            <span className="tech-badge test-badge">Cypress</span>
                            <span className="tech-badge test-badge">Selenium</span>
                        </div>
                    </div>
                    <div className="test-category">
                        <h4>Mobile</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">Appium</span>
                            <span className="tech-badge test-badge">Detox</span>
                            <span className="tech-badge test-badge">Espresso</span>
                        </div>
                    </div>
                    <div className="test-category">
                        <h4>Unitaire & Intégration</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">Jest</span>
                            <span className="tech-badge test-badge">Vitest</span>
                            <span className="tech-badge test-badge">JUnit</span>
                            <span className="tech-badge test-badge">PyTest</span>
                        </div>
                    </div>
                    <div className="test-category">
                        <h4>Performance</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">k6</span>
                            <span className="tech-badge test-badge">JMeter</span>
                            <span className="tech-badge test-badge">Gatling</span>
                        </div>
                    </div>
                    <div className="test-category">
                        <h4>Sécurité</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">OWASP ZAP</span>
                            <span className="tech-badge test-badge">Burp Suite</span>
                        </div>
                    </div>
                    <div className="test-category">
                        <h4>IA & Test Intelligent</h4>
                        <div className="tech-badges">
                            <span className="tech-badge test-badge">Testim</span>
                            <span className="tech-badge test-badge">Mabl</span>
                            <span className="tech-badge test-badge">Copilot</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
