import React from 'react';

const Hero = () => {
    return (
        <section className="hero container">
            <div className="hero-content">
                <p className="hero-intro-text">Hey, I'm Anas 👋</p>
                <h1 className="hero-title">
                    <span className="accent-text">Full Stack</span><br/>
                    <span className="title-text">Developer</span>
                </h1>
                <p className="hero-description">
                    Développeur passionné par la création d'expériences numériques complètes, je me positionne à l'intersection de trois disciplines complémentaires : le développement mobile, le développement web fullstack et le test logiciel avec les technologies les plus récentes.
                </p>
                <a href="/cv.pdf" download="Anas_Elmadiouni_CV.pdf" className="btn-primary">
                    Télécharger mon CV
                </a>
            </div>
            <div className="hero-image">
                <img src="/profile.png" alt="Anas Profile Picture" />
            </div>
        </section>
    );
};

export default Hero;
