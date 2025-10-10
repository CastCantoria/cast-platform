// frontend/src/pages/Blog.jsx
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "La Spiritualité du Chant Sacré",
      excerpt: "Exploration de la dimension contemplative dans la pratique chorale",
      content: "Le chant sacré n'est pas simplement une performance artistique, mais une véritable ascèse spirituelle. Chaque répétition, chaque concert devient un moment de grâce où la technique vocale rencontre la prière du cœur...",
      author: "Éric RASAMIMANANA",
      date: "15 Janvier 2025",
      category: "Spiritualité",
      readTime: "5 min",
      image: "/images/inspiration/inspiration1.jpg"
    },
    {
      id: 2,
      title: "Préparations du Concert de Pâques 2025",
      excerpt: "Les coulisses de notre prochain grand événement musical",
      content: "Alors que nous entamons les répétitions du Requiem de Mozart pour Pâques 2025, c'est tout un univers de dévotion et d'exigence artistique qui s'ouvre à nous. Chaque pupitre travaille avec une ferveur particulière...",
      author: "Jules R.",
      date: "10 Janvier 2025",
      category: "Concerts",
      readTime: "4 min",
      image: "/images/gallery/photo2.jpg"
    },
    {
      id: 3,
      title: "L'Héritage de Lucien Emmanuel RANDRIANARIVELO",
      excerpt: "Hommage à l'homme qui donna une âme malgache à la musique sacrée",
      content: "Il y a des personnes dont le passage marque durablement une institution. Lucien Emmanuel RANDRIANARIVELO fut de celles-là. Son travail de transcription et d'adaptation des partitions classiques...",
      author: "Liva ANDRIAMANALINARIVO",
      date: "5 Janvier 2025",
      category: "Histoire",
      readTime: "6 min",
      image: "/images/hero/photo-choeur.jpeg"
    },
    {
      id: 4,
      title: "L'Œcuménisme en Musique",
      excerpt: "Comment le chant unit les traditions chrétiennes de Madagascar",
      content: "Le C.A.S.T. Cantoria se veut un pont musical entre les différentes confessions chrétiennes. Catholiques, protestants, anglicans et orthodoxes se retrouvent autour du même patrimoine sacré...",
      author: "Pasteur Samuel R.",
      date: "28 Décembre 2024",
      category: "Réflexion",
      readTime: "7 min",
      image: "/images/gallery/photo3.jpg"
    },
    {
      id: 5,
      title: "Techniques Vocales pour Choriste Sacré",
      excerpt: "Quelques conseils pour développer sa voix dans le répertoire liturgique",
      content: "Chanter dans un chœur sacré demande une approche technique particulière. Au-delà de la justesse et de l'harmonie, il s'agit de développer une voix qui porte la prière...",
      author: "Sarah, Soprano",
      date: "20 Décembre 2024",
      category: "Pédagogie",
      readTime: "8 min",
      image: "/images/membres/pcast15.jpg"
    },
    {
      id: 6,
      title: "Les Lieux Sacrés de Tanà",
      excerpt: "Portrait des sanctuaires qui accueillent nos concerts",
      content: "Antananarivo regorge de lieux sacrés aux acoustiques exceptionnelles. De la Cathédrale d'Andohalo à l'église de Faravohitra, chaque sanctuaire offre une expérience unique...",
      author: "Thomas, Basse",
      date: "15 Décembre 2024",
      category: "Lieux",
      readTime: "5 min",
      image: "/images/gallery/photo5.jpg"
    }
  ];

  const categories = [
    { name: "Tous les articles", count: blogPosts.length, icon: "📚" },
    { name: "Spiritualité", count: blogPosts.filter(post => post.category === "Spiritualité").length, icon: "🙏" },
    { name: "Concerts", count: blogPosts.filter(post => post.category === "Concerts").length, icon: "🎭" },
    { name: "Histoire", count: blogPosts.filter(post => post.category === "Histoire").length, icon: "📜" },
    { name: "Réflexion", count: blogPosts.filter(post => post.category === "Réflexion").length, icon: "💭" },
    { name: "Pédagogie", count: blogPosts.filter(post => post.category === "Pédagogie").length, icon: "🎓" },
    { name: "Lieux", count: blogPosts.filter(post => post.category === "Lieux").length, icon: "🏛️" }
  ];

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="hero-content">
          <h1>Actualités & Réflexions</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Des mots qui accompagnent les notes, des réflexions qui éclairent la foi"
          </blockquote>
        </div>
      </section>

      {/* Blog Content */}
      <section className="blog-content">
        <div className="container">
          <div className="blog-layout">
            {/* Sidebar - Catégories */}
            <aside className="blog-sidebar">
              <div className="sidebar-section">
                <h3>Catégories</h3>
                <div className="categories-list">
                  {categories.map(category => (
                    <button key={category.name} className="category-btn">
                      <span className="category-icon">{category.icon}</span>
                      <span className="category-name">{category.name}</span>
                      <span className="category-count">({category.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sidebar-section">
                <h3>Derniers Articles</h3>
                <div className="recent-posts">
                  {blogPosts.slice(0, 3).map(post => (
                    <div key={post.id} className="recent-post">
                      <div className="recent-post-image">
                        <img src={post.image} alt={post.title} />
                      </div>
                      <div className="recent-post-content">
                        <h4>{post.title}</h4>
                        <span className="recent-post-date">{post.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sidebar-section">
                <h3>Newsletter</h3>
                <div className="newsletter-box">
                  <p>Recevez nos actualités et réflexions par email</p>
                  <div className="newsletter-form">
                    <input 
                      type="email" 
                      placeholder="Votre email" 
                      className="newsletter-input"
                    />
                    <button className="newsletter-btn">S'abonner</button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content - Articles */}
            <main className="blog-main">
              <div className="blog-header">
                <h2>Dernières Publications</h2>
                <p>Découvrez les réflexions et actualités du C.A.S.T. Cantoria</p>
              </div>

              <div className="blog-grid">
                {blogPosts.map(post => (
                  <article key={post.id} className="blog-card">
                    <div className="blog-card-image">
                      <img src={post.image} alt={post.title} />
                      <div className="blog-card-category">{post.category}</div>
                    </div>
                    
                    <div className="blog-card-content">
                      <div className="blog-card-meta">
                        <span className="blog-date">{post.date}</span>
                        <span className="blog-read-time">{post.readTime} de lecture</span>
                      </div>
                      
                      <h3 className="blog-card-title">{post.title}</h3>
                      <p className="blog-card-excerpt">{post.excerpt}</p>
                      
                      <div className="blog-card-footer">
                        <div className="blog-author">
                          <span className="author-by">Par</span>
                          <span className="author-name">{post.author}</span>
                        </div>
                        <button className="read-more-btn">
                          Lire la suite →
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="blog-pagination">
                <button className="pagination-btn active">1</button>
                <button className="pagination-btn">2</button>
                <button className="pagination-btn">3</button>
                <button className="pagination-next">Suivant →</button>
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="blog-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Restez Connecté</h2>
            <p>
              Ne manquez aucun de nos articles, réflexions et annonces de concerts. 
              Abonnez-vous à notre newsletter pour recevoir régulièrement du contenu inspirant.
            </p>
            <div className="cta-buttons">
              <button className="cta-btn primary">S'abonner à la Newsletter</button>
              <button className="cta-btn secondary">Nous Suivre sur les Réseaux</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;