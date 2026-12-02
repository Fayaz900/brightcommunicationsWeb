import { staticPageMetadata } from "@/lib/seo";
import { PageSeo } from "@/components/PageSeo";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteSettings } from "@/lib/site-settings";
import {
  brightWayItems,
  teamRoles,
  whoWeWorkWithCards,
} from "@/lib/site-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = staticPageMetadata("/about");

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <SiteNav />
      <PageSeo path="/about" settings={settings} />

      <main>
        {/* Block 1 — Hero */}
        <section className="inner-hero">
          <div className="inner-hero__bg" aria-hidden="true" />
          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <nav className="inner-hero__breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>About</span>
            </nav>
            <p className="section-eyebrow">A Little About Bright</p>
            <h1 className="heading-display heading-xl inner-hero__title">
              We&apos;ve Been Thinking Bright Since 1996.
            </h1>
            <p className="about-hero__subhead">And we&apos;re not done yet.</p>
            <div className="about-hero__copy">
              <p className="inner-hero__desc">
                We&apos;re Bright Communications, an integrated communications agency
                in Kochi, Kerala. We&apos;re a team of thinkers, makers, and curious
                people who believe a good idea can change how the world sees a
                brand. For three decades, we&apos;ve helped businesses find their
                voice, tell their story, and connect with the people who matter.
              </p>
              <p className="inner-hero__desc">
                We bring experience, curiosity, and a fresh pair of eyes to every
                brief.
              </p>
            </div>
            <div className="about-hero__cta">
              <a href="#story" className="btn-outline btn-outline--light">
                Get To Know Us &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* Block 2 — Our Story */}
        <section className="section" id="story">
          <div className="container">
            <div className="about-editorial-grid">
              <div>
                <p className="section-eyebrow">Where It All Began</p>
                <h2 className="heading-display heading-lg">
                  Every Big Idea Has A Beginning. Ours Was In 1996.
                </h2>
              </div>
              <div className="about-prose-stack">
                <p className="body-lg">
                  Back then, advertising looked very different. Print ruled, screens
                  were small, and &ldquo;going viral&rdquo; still meant a bad cold.
                </p>
                <p className="body-md">
                  Since then, platforms have come and gone, audiences have moved,
                  and business has picked up speed. One thing stayed put: good
                  communication still starts with a good idea.
                </p>
                <p className="body-md">
                  Bright began with a belief in that idea. We&apos;ve grown with the
                  industry ever since, helping brands find the right message and
                  show up in ways people remember.
                </p>
                <p className="body-md">
                  Three decades on, our favourite part is still the next idea.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Block 3 — Our Philosophy */}
        <section className="section section--gray" id="philosophy">
          <div className="container">
            <div className="about-editorial-grid">
              <div>
                <p className="section-eyebrow">What We Believe</p>
                <h2 className="heading-display heading-lg">
                  Creativity Isn&apos;t Decoration. It&apos;s How We Make A
                  Difference.
                </h2>
              </div>
              <div className="about-prose-stack">
                <p className="body-lg">
                  A good-looking campaign is nice. One that solves a problem, starts
                  a conversation, or moves a business forward is better. That&apos;s
                  the kind we want to make.
                </p>
                <p className="body-md">
                  It starts with listening and asking better questions. Then comes
                  the idea that fits the brand and the people it&apos;s trying to
                  reach, built with care.
                </p>
                <p className="body-md">
                  We&apos;re not here to make noise. We&apos;re here to make the
                  right noise, for the right reasons.
                </p>
                <blockquote className="about-pull-quote">
                  Make it meaningful. Make it memorable. Make it matter.
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Block 4 — What Makes Us Different */}
        <section className="section section--dark" id="bright-way">
          <div className="container">
            <div className="about-editorial-grid">
              <div>
                <p
                  className="section-eyebrow"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  The Bright Way
                </p>
                <h2
                  className="heading-display heading-lg"
                  style={{ color: "#fff" }}
                >
                  Good Work Starts With Good Questions.
                </h2>
              </div>

              <ol className="about-bright-way__list">
                {brightWayItems.map((item, index) => (
                  <li key={item.title} className="about-bright-way__item">
                    <span className="about-bright-way__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="about-bright-way__title">{item.title}</h3>
                      <p className="about-bright-way__desc">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Block 5 — Experience */}
        <section className="section about-experience" id="experience">
          <div className="container">
            <div className="about-editorial-grid">
              <div>
                <p className="section-eyebrow">Experience With An Open Mind</p>
                <h2 className="heading-display heading-lg">
                  We Know A Thing Or Two. We Keep Learning Anyway.
                </h2>
              </div>
              <div className="about-prose-stack">
                <p className="body-lg">
                  Thirty years in, we&apos;ve watched the industry change more than
                  once. We&apos;ve tried things that worked and a few that didn&apos;t,
                  and we&apos;ve learned from both.
                </p>
                <p className="body-md">
                  We bring those lessons to today&apos;s opportunities, without
                  assuming yesterday&apos;s answers will solve tomorrow&apos;s
                  problems.
                </p>
                <div className="about-experience__feature">
                  <p className="about-experience__since">Since 1996</p>
                  <p className="body-md">
                    A long-standing belief in good ideas and meaningful
                    communication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6 — Who We Work With */}
        <section className="section" id="who-we-work-with">
          <div className="container">
            <div className="about-audience__intro">
              <p className="section-eyebrow">Different Starting Points, Same Care</p>
              <h2 className="heading-display heading-lg">
                Wherever You Are In Your Journey, Let&apos;s Talk.
              </h2>
              <div className="about-prose-stack" style={{ marginTop: 24 }}>
                <p className="body-lg">
                  Some businesses are building a brand from scratch. Others have
                  been around for years and are ready for a new chapter. Both
                  deserve ideas that fit where they&apos;re headed.
                </p>
                <p className="body-md">
                  We like working with people who ask questions, explore
                  possibilities, and want their next move to count. We&apos;re based
                  in Kochi, and we work with brands across Kerala and wherever an
                  idea needs to travel.
                </p>
              </div>
            </div>

            <div className="values-grid">
              {whoWeWorkWithCards.map((card) => (
                <article key={card.title} className="value-card">
                  <h3 className="value-card__title">{card.title}</h3>
                  <p className="value-card__desc">{card.desc}</p>
                </article>
              ))}
            </div>

            <p className="about-audience__closing">
              If you&apos;re searching for the best advertising agency in Kochi or
              the best digital marketing company in Kerala, we&apos;d like the
              chance to earn the title.
            </p>
          </div>
        </section>

        {/* Block 7 — Our People */}
        <section className="section section--gray" id="people">
          <div className="container">
            <div className="about-people__header">
              <p className="section-eyebrow">The People Behind The Ideas</p>
              <h2 className="heading-display heading-lg">
                Good Ideas Come From People Who Care.
              </h2>
              <div className="about-prose-stack" style={{ marginTop: 24 }}>
                <p className="body-lg">
                  The best work rarely comes from one person alone in a room with
                  all the answers. It comes from conversation, curiosity, different
                  points of view, and people who care enough to keep making it
                  better.
                </p>
                <p className="body-md">
                  That&apos;s the spirit we bring to every brief: open minds, honest
                  questions, and a shared wish to find the idea that fits.
                </p>
              </div>
            </div>

            <div className="team-grid team-grid--roles">
              {teamRoles.map((member) => {
                const label = member.featured ? member.name : member.role;
                const roleLabel = member.featured ? "Founder" : member.name;
                const initial = member.name.trim().charAt(0).toUpperCase();
                return (
                  <article
                    key={member.role}
                    className={`team-card${member.featured ? " team-card--featured" : ""}`}
                  >
                    <div className="team-card__initial" aria-hidden="true">
                      {initial}
                    </div>
                    <div className="team-card__overlay">
                      <h3 className="team-card__name">{label}</h3>
                      <p className="team-card__role">{roleLabel}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Block 8 — Call To Action */}
        <section className="blog-cta-section">
          <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
            <p
              className="section-eyebrow"
              style={{ color: "rgba(255, 255, 255, 0.6)" }}
            >
              Your Turn
            </p>
            <h2
              className="heading-display"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                color: "#fff",
                margin: "12px 0 20px",
              }}
            >
              Enough About Us. What About You?
            </h2>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: "rgba(245, 240, 232, 0.8)",
                marginBottom: "16px",
              }}
            >
              A new brand. An established business that needs fresh eyes. A
              challenge you&apos;re still figuring out. Whatever it is, we&apos;d
              love to hear about it.
            </p>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: "rgba(245, 240, 232, 0.75)",
                marginBottom: "28px",
              }}
            >
              Let&apos;s start with a conversation and see what we can build
              together.
            </p>
            <p className="about-cta__kicker">Let&apos;s Build Something Bright.</p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/contact"
                className="btn-dark"
                style={{
                  background: "var(--cream)",
                  color: "var(--black)",
                  padding: "14px 32px",
                  borderRadius: "999px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Start A Conversation &rarr;
              </Link>
            </div>
            <p className="about-cta__note">
              No perfect brief needed. Just a good place to start.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} />
    </>
  );
}
