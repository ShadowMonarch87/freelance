import { useNavigate } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaTools, FaEnvelope, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';



function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md fixed w-full z-10">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-600">Freelance Platform</div>
          <nav className="space-x-6">
            <a href="#home" className="text-gray-700 hover:text-indigo-600">Accueil</a>
            <a href="#about" className="text-gray-700 hover:text-indigo-600">À propos</a>
            <a href="#features" className="text-gray-700 hover:text-indigo-600">Fonctionnalités</a>
            <a href="#contact" className="text-gray-700 hover:text-indigo-600">Contact</a>
            <button
              onClick={() => navigate('/register')}
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition duration-300"
            >
              S'inscrire
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-indigo-600 text-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Bienvenue sur Freelance Platform</h1>
            <p className="text-lg mb-6">Connectez-vous avec des freelances talentueux et faites décoller vos projets.</p>
            <button
              onClick={() => navigate('/register')}
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition duration-300"
            >
              Commencer
            </button>
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <img
              src="/hero-illustration.png" // Remplace par ton image dans public/
              alt="Hero Illustration"
              className="w-full max-w-md mx-auto"
            />
          </div>
          
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos Fonctionnalités</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white shadow-md rounded-lg">
              <FaTools className="text-indigo-600 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">Projets sur mesure</h3>
              <p className="text-gray-600 mt-2">Créez et gérez vos projets avec facilité.</p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-lg">
              <FaEnvelope className="text-indigo-600 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">Support 24/7</h3>
              <p className="text-gray-600 mt-2">Nous sommes là pour vous aider à tout moment.</p>
            </div>
            <div className="p-6 bg-white shadow-md rounded-lg">
              <FaInfoCircle className="text-indigo-600 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">Ressources éducatives</h3>
              <p className="text-gray-600 mt-2">Apprenez à optimiser vos compétences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h1 class="text-red-700 font-bold">Erreur : action non autorisée.</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Ce que disent nos utilisateurs</h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <div className="p-6 bg-gray-50 shadow-md rounded-lg max-w-sm">
              <p className="text-gray-600 italic">"Une plateforme incroyable pour trouver des talents !"</p>
              <p className="mt-4 text-gray-800 font-semibold">- Jean Dupont</p>
            </div>
            <div className="p-6 bg-gray-50 shadow-md rounded-lg max-w-sm">
              <p className="text-gray-600 italic">"Simple, rapide et efficace."</p>
              <p className="mt-4 text-gray-800 font-semibold">- Marie Leclerc</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary CTA */}
      <section className="py-16 bg-indigo-100 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Prêt à commencer ?</h2>
          <button
            onClick={() => navigate('/register')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            Inscrivez-vous maintenant
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-6 text-center">
          <p className="mb-2">© 2025 Freelance Platform. Tous droits réservés.</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="hover:text-indigo-400"><FaFacebook /></a>
            <a href="#" className="hover:text-indigo-400"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-400"><FaInstagram /></a>
          </div>
          <p className="mt-2 text-sm text-gray-400">Contact : info@freelanceplatform.com</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;