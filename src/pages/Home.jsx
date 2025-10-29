import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const Home = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="grow">
        {/* Hero Section */}
        <section className="bg-primary text-white py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h1 className="display-4 fw-bold">Welcome to Our Playschool</h1>
                <p className="lead">
                  Providing a nurturing and fun environment for your child's early learning journey.
                </p>
                <a href="/register" className="btn btn-light btn-lg">Get Started</a>
              </div>
              <div className="col-lg-6">
                <img src="https://picsum.photos/500/300?random=1" className="img-fluid rounded" alt="Playschool" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-5">Why Choose Us?</h2>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body text-center">
                    <i className="bi bi-heart-fill text-primary fs-1 mb-3"></i>
                    <h5 className="card-title">Nurturing Environment</h5>
                    <p className="card-text">
                      We provide a safe and loving atmosphere where children can thrive and learn.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body text-center">
                    <i className="bi bi-book-fill text-success fs-1 mb-3"></i>
                    <h5 className="card-title">Quality Education</h5>
                    <p className="card-text">
                      Our experienced teachers use modern methods to foster creativity and learning.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body text-center">
                    <i className="bi bi-people-fill text-info fs-1 mb-3"></i>
                    <h5 className="card-title">Community Focus</h5>
                    <p className="card-text">
                      We build strong partnerships with parents to support your child's development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-light py-5">
          <div className="container text-center">
            <h2>Ready to Enroll Your Child?</h2>
            <p className="lead">Join our community of happy families today.</p>
            <a href="/register" className="btn btn-primary btn-lg">Register Now</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
