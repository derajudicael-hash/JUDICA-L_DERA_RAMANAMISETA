import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="hero min-h-[85vh] bg-base-200">
      <div className="hero-content flex-col lg:flex-row gap-10">
        
        {/* Image adaptée au contexte Blog Startup */}
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
          alt="Blog startup"
          className="max-w-md rounded-xl shadow-2xl"
        />

        {/* Texte */}
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-4">
            Bienvenue sur <span className="text-primary">Blog Moderne Startup</span>
          </h1>

          <p className="py-4 text-lg max-w-xl">
            Découvrez une plateforme unique où les passionnés de technologie et de développement web peuvent publier leurs idées, partager leurs projets et interagir avec une communauté dynamique. Explorez des articles approfondis sur React, Next.js, MongoDB, UI/UX design et bien plus encore. Notre interface est intuitive et pensée pour faciliter la lecture, l’écriture et le partage d’informations.
          </p>

          <p className="py-2 text-lg max-w-xl">
            Que vous soyez un développeur expérimenté ou un débutant curieux, trouvez des tutoriels détaillés, des guides pratiques et des inspirations pour vos projets. Commentez, likez et connectez-vous avec d'autres passionnés pour enrichir votre expérience. Chaque article est conçu pour offrir un contenu clair, pertinent et engageant.
          </p>

          {/* Catégories mises en avant */}
          <div className="flex gap-3 mb-6 flex-wrap mt-4">
            <div className="badge badge-primary badge-lg">Next.js</div>
            <div className="badge badge-secondary badge-lg">React</div>
            <div className="badge badge-accent badge-lg">UI/UX</div>
            <div className="badge badge-outline badge-lg">MongoDB</div>
            <div className="badge badge-info badge-lg">Fullstack</div>
            <div className="badge badge-success badge-lg">Startups</div>
          </div>

          {/* Boutons */}
          <div className="flex gap-4 mt-4">
            <Link href="/create" className="btn btn-primary">
              Créer un article
            </Link>

            <Link href="#articles" className="btn btn-outline">
              Explorer les articles
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;