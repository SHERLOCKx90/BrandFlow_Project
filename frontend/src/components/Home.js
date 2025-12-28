import React from "react";
import "../styles/Home.css";
import {
  Rocket,
  Settings,
  Megaphone,
  BarChart3,
  Users,
  CheckCircle,
  Handshake,
  Workflow,
  GitGraph,
  ChartNoAxesCombinedIcon,
  Asterisk,
  ChevronsUp,
} from "lucide-react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">BrandFlow.</h1>
          <p className="hero-subtitle">
            Product & Marketing Campaign Management Platform
          </p>
        </div>
      </header>

      <main className="content">
        <section className="section">
          <h2 className="section-title-features">Features</h2>
          <div className="grid">
            <div className="item">
              <Rocket size={22} className="icon blue" />
              <div className="item-text">
                <h3>Launch products</h3>
                <p>Introduce new products efficiently with guided workflows.</p>
              </div>
            </div>
            <div className="item">
              <Settings size={22} className="icon orange" />
              <div className="item-text">
                <h3>Lifecycle management</h3>
                <p>
                  Plan, iterate, and maintain product lifecycles end‑to‑end.
                </p>
              </div>
            </div>
            <div className="item">
              <Megaphone size={22} className="icon blue" />
              <div className="item-text">
                <h3>Campaigns</h3>
                <p>Start and manage multi‑channel campaigns in one place.</p>
              </div>
            </div>
            <div className="item">
              <BarChart3 size={22} className="icon orange" />
              <div className="item-text">
                <h3>Market analytics</h3>
                <p>Monitor performance with compact, real‑time dashboards.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-usecases">
          <div className="usecases-content">
            <div className="usecases-left">
              <h2 className="section-title-usecases">Use cases</h2>
              <ul className="list">
                <li>
                  <Asterisk className="icon orange" /> Startups launching first
                  products
                </li>
                <li>
                  <Asterisk className="icon orange" /> Enterprises coordinating
                  multiple campaigns
                </li>
                <li>
                  <Asterisk className="icon orange" /> Marketing teams tracking
                  outcomes
                </li>
                <li>
                  <Asterisk className="icon orange" /> Product managers
                  streamlining workflows
                </li>
              </ul>
            </div>
            <div className="usecases-right">
              <img
                src="/assets/home-usecases-image.svg"
                alt="usecases"
                className="usecases-image"
              />
            </div>
          </div>
        </section>


        <section className="section-benefits">
          <h2 className="section-title-benefits">
            Unlock Value: Our Key
            <span className="gradient-span"> Benefits.</span>
          </h2>
          <div className="grid small">
            <div className="tag">
              <Workflow size={36} className="icon blue" />
              <span>Streamlined processes</span>
            </div>
            <div className="tag">
              <Handshake size={36} className="icon orange" />
              <span>Team collaboration</span>
            </div>
            <div className="tag">
              <ChartNoAxesCombinedIcon size={36} className="icon blue" />
              <span>Data‑driven decisions</span>
            </div>
            <div className="tag">
              <ChevronsUp size={36} className="icon orange" />
              <span>Faster go‑to‑market</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="workflow">
            <div className="useCase-left">
              <h2 className="section-title-workflow">
                How does <span className="gradient-span">BrandFlow</span> works?
              </h2>
              <p className="section-subtitle-workflow">
                See how BrandFlow streamlines your whole Business pipeline, from
                launching products to start marketing campaigns.
              </p>
              <button className="workflow-button">
                <Link className="read-link" to="/read">
                  Read More
                </Link>
              </button>
            </div>
            <div className="useCase-right">
              <img src="/assets/usecase.jpg" alt="Use Case image" />
            </div>
          </div>
        </section>

        <section className="section-about">
          <h2 className="section-title-about">About us</h2>
          <p className="about">
            BrandFlow is built for product managers, marketers, and engineers
            focused on simplifying product and campaign operations. We design
            compact, reliable tools that help teams move faster and make
            informed decisions.
          </p>
        </section>
        <section className="footer">
          <p className="footer-text">
            © 2025 TeamA - PG26JFR001. All rights reserved.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Home;
