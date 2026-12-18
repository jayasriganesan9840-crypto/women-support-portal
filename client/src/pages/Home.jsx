
import React from "react";
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    HeartHandshake,
    Scale,
    Landmark,
    Phone
} from "lucide-react";

const Home = () => {
    return (
        <div className="home-page">

            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tagline">
                        Awareness • Support • Empowerment
                    </span>

                    <h1>
                        Empowering Women,
                        <br />
                        Building a Safer Future.
                    </h1>

                    <p>
                        Discover important information about women's rights,
                        government schemes, emergency helplines and support
                        organizations — all in one place.
                    </p>

                    <Link to="/resources" className="primary-button">
                        Explore Resources
                    </Link>
                </div>

                <div className="hero-icon">
                    <ShieldCheck size={100} />
                </div>
            </section>

            <section className="home-intro">
                <h2>Our Purpose</h2>

                <p>
                    Our portal helps women access reliable information,
                    understand their rights and find support when needed.
                    We aim to make important resources easy to discover
                    and accessible to everyone.
                </p>
            </section>

            <section className="category-section">
                <h2>Explore Our Categories</h2>

                <div className="category-cards">

                    <div className="home-category-card">
                        <Scale size={35} />
                        <h3>Women's Rights</h3>
                        <p>Learn about legal rights and protections.</p>
                    </div>

                    <div className="home-category-card">
                        <Landmark size={35} />
                        <h3>Government Schemes</h3>
                        <p>Discover government support and welfare schemes.</p>
                    </div>

                    <div className="home-category-card">
                        <Phone size={35} />
                        <h3>Helplines</h3>
                        <p>Find important helpline contact information.</p>
                    </div>

                    <div className="home-category-card">
                        <HeartHandshake size={35} />
                        <h3>Support Organizations</h3>
                        <p>Explore organizations offering support to women.</p>
                    </div>

                </div>
            </section>

            <section className="home-cta">
                <h2>Knowledge Creates Confidence</h2>
                <p>Take the first step towards awareness and empowerment.</p>

                <Link to="/resources" className="secondary-button">
                    View All Resources
                </Link>
            </section>

        </div>
    );
};

export default Home;
