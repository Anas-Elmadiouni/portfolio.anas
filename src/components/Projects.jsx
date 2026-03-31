import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: "App Mobile de News",
            year: "2023",
            category: "Mobile Dev - React Native / Flutter",
            description: "Une application mobile moderne de diffusion d'actualités en temps réel avec notifications push et système de favoris.",
            image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=400&h=300"
        },
        {
            title: "App des cours IT",
            year: "2023",
            category: "Mobile Dev - Education",
            description: "Plateforme mobile d'apprentissage en ligne dédiée aux technologies de l'informatique avec suivi de progression et quizz interactifs.",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&h=300"
        },
        {
            title: "Gestion de Banque",
            year: "2024",
            category: "Fullstack Web - Finance",
            description: "Logiciel de gestion bancaire sécurisé permettant le suivi des transactions, la gestion des comptes clients et des rapports financiers détaillés.",
            image: "https://images.unsplash.com/photo-1550565118-3d1428df7a9f?auto=format&fit=crop&w=400&h=300"
        },
        {
            title: "Système de Gestion d'Archive",
            year: "2023",
            category: "Fullstack Web - Internal Tool",
            description: "Plateforme d'archivage numérique sécurisée pour le stockage, la recherche rapide et la classification intelligente de documents volumineux.",
            image: "https://images.unsplash.com/photo-1544391496-1ca7c97457cd?auto=format&fit=crop&w=400&h=300"
        },
        {
            title: "Plateforme Musicale Digitale",
            year: "2024",
            category: "Web Fullstack - Streaming",
            description: "Application web de type streaming musical avec gestion de playlists, recherche avancée et lecture audio haute fidélité.",
            image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&h=300"
        }
    ];

    return (
        <section className="featured-works container" id="projects">
            <h2 className="section-title">Mes Projets</h2>
            <div className="works-list">
                {projects.map((project, index) => (
                    <React.Fragment key={index}>
                        <article className="work-item">
                            <div className="work-img">
                                <img src={project.image} alt={project.title} />
                            </div>
                            <div className="work-info">
                                <h3 className="work-title">{project.title}</h3>
                                <div className="work-meta">
                                    <span className="badge">{project.year}</span>
                                    <span className="category">{project.category}</span>
                                </div>
                                <p className="work-description">
                                    {project.description}
                                </p>
                            </div>
                        </article>
                        {index < projects.length - 1 && <hr className="divider" />}
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};

export default Projects;
