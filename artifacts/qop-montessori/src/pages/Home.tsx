import { useEffect, useState } from "react";

const imgHero = "/photos/hero.jpg";
const imgBuilding = "/photos/building.jpg";
const imgCarpentry = "/photos/carpentry.jpg";
const imgBlueberries = "/photos/blueberries.jpg";
const imgCow = "/photos/cow.jpg";
const imgTimeline = "/photos/timeline.jpg";
const imgBooks = "/photos/books.jpg";
const imgBanner = "/photos/banner.jpg";

interface FormData {
  name: string;
  email: string;
  phone: string;
  grade: string;
}

function LeadForm() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", grade: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="lead-form-box">
        <div className="form-success">
          <span className="check">✦</span>
          Thank you, {form.name}!<br /><br />
          We will be in touch soon to schedule your family's visit. Classes begin August 25, 2026.
        </div>
      </div>
    );
  }

  return (
    <div className="lead-form-box">
      <h3>Request Information</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Parent / Guardian Name</label>
          <input
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="form-field">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="(000) 000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label>Student's Current Grade</label>
          <select
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            required
          >
            <option value="">Select grade…</option>
            <option value="4">Grade 4 (Age 10)</option>
            <option value="5">Grade 5 (Age 11)</option>
            <option value="6">Grade 6 (Age 11–12)</option>
            <option value="7">Grade 7 (Age 12–13)</option>
            <option value="8">Grade 8 (Age 13–14)</option>
          </select>
        </div>
        <button type="submit" className="form-submit">
          Request Information →
        </button>
        <div className="form-note">No tuition for grades 7–8 · Limited to 10 students</div>
      </form>
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("visible"), i * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* NAV */}
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <a className="nav-brand" href="#">✦ Queen of Peace MAP</a>
        <div className="nav-links">
          <a href="#mission">Mission</a>
          <a href="#programs">Programs</a>
          <a href="#faith">Faith & Farm</a>
          <a href="#stories">Stories</a>
          <a href="#admissions">Admissions</a>
          <a href="#inquire" className="nav-cta">Enroll for Fall 2026</a>
        </div>
      </nav>

      {/* URGENCY BAND */}
      <div className="urgency-band" style={{ marginTop: "3.5rem" }}>
        <p>Classes begin <strong>August 25, 2026</strong> — Limited to <strong>10 students</strong></p>
        <a href="#inquire">Reserve Your Child's Place →</a>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow anim-fade-up-1">✦ Point Marion, PA – Morgantown, WV Area ✦</div>
          <h1 className="hero-title anim-fade-up-2">
            Queen of Peace<br /><em>Montessori</em><br />Adolescent Program
          </h1>
          <div className="hero-motto anim-fade-up-3">Pax et Reconcilatio — Peace & Reconciliation</div>
          <div className="anim-fade-up-4" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <a className="hero-cta" href="#inquire">Enroll for Fall 2026 →</a>
            <a className="hero-cta-secondary" href="#programs">Explore the Program ↓</a>
          </div>
        </div>
        <div className="hero-right">
          {/* Hero photo — full-bleed, fills the right column */}
          <div className="hero-photo-wrap">
            <img src={imgHero} alt="Students with calf on the farm" className="hero-photo" />
            <div className="hero-photo-overlay" />
          </div>
          <div className="hero-quote-block anim-fade-up-5">
            <blockquote>
              "The greatest sign of success for a teacher… is to be able to say, 'The children are now working as if I did not exist.'"
            </blockquote>
            <cite>— Dr. Maria Montessori</cite>
          </div>
        </div>
      </section>

      {/* INTRO BAND */}
      <div className="intro-band">
        <p>A classically structured <strong>Montessori hybrid micro-school</strong> in the tradition of the Catholic Church — blending faith, farming, and the full flowering of the adolescent mind. Classes begin <strong>August 25, 2026</strong>. Enrollment limited to <strong>10 students</strong>.</p>
      </div>

      {/* SOCIAL PROOF */}
      <div className="social-proof reveal">
        <div className="stat-item">
          <div className="stat-number">2012</div>
          <div className="stat-label">Program Founded</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">10</div>
          <div className="stat-label">Students per Class</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">$0</div>
          <div className="stat-label">Tuition for Grades 7–8</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">5</div>
          <div className="stat-label">Core Programs</div>
        </div>
      </div>

      {/* MISSION */}
      <section className="mission" id="mission">
        <div className="mission-left reveal">
          <div className="mission-number">01</div>
          <div className="section-label">Our Mission</div>
          <div className="gold-line" />
        </div>
        <div className="mission-right reveal">
          <h2>Forming the whole person — mind, body, soul, and hands</h2>
          <p>The Queen of Peace Montessori Adolescent Program serves students ages 10–13 in a multi-aged classroom rooted in Dr. Montessori's Third Plane of Development. We honor the child's individual conscience, free will, and divine calling.</p>
          <p>Faith is taught through the <em>Catechesis of the Good Shepherd</em> — a 70-year ecumenical program drawing students into relationship with the Heart of Jesus. The timeline of history melds secular and Christian heritage into one seamless study of civilization.</p>
          <p>Our motto is <strong>Pax et Reconcilatio</strong>. Our patron is Mary, Queen of Peace. Our model is the rhythm of work, prayer, and study found in the discipline of the monastery — and mirrored in the natural world.</p>
          <blockquote style={{ borderLeft: "3px solid var(--gold)", paddingLeft: "1.25rem", fontStyle: "italic", color: "#3a3628", marginTop: "1.5rem" }}>
            "One test of the correctness of educational procedure is the happiness of the child." — Dr. Montessori
          </blockquote>
          {/* Mission section photo */}
          <div style={{ marginTop: "2rem" }} className="site-photo-frame">
            <img src={imgBuilding} alt="The school building" className="site-photo" />
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY STRIP — 3 images across full width */}
      <div className="photo-strip reveal">
        <div className="photo-strip-item">
          <img src={imgCarpentry} alt="Students building with wood" />
        </div>
        <div className="photo-strip-item">
          <img src={imgBlueberries} alt="Blueberries on the vine" />
        </div>
        <div className="photo-strip-item photo-strip-item--overlay">
          <img src={imgCow} alt="Student with cows on the farm" />
          <div className="photo-strip-caption">
            <div className="section-label" style={{ color: "var(--gold-lt)" }}>Est. 2012</div>
            <p style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", color: "var(--cream)", fontSize: "1.15rem", lineHeight: 1.5 }}>
              "Each student is received as a unique vocation — not a problem to be managed, but a soul to be formed."
            </p>
          </div>
        </div>
      </div>

      {/* PROGRAMS */}
      <section className="programs" id="programs">
        <div className="programs-header reveal">
          <div className="section-label">What We Offer</div>
          <div className="gold-line-center" />
          <h2>A Full Life of Learning</h2>
        </div>
        <div className="programs-grid">
          {[
            { icon: "🌿", title: "Agricultural Work-Tuition", body: "Following the Cristo Rey model, students ages 12+ work one day per week on a real farm — learning profitable, regenerative small-scale agriculture that transfers directly to life skills." },
            { icon: "📖", title: "Classical Montessori Academics", body: "Four days of integrated study: Latin, literature, mathematics, science, art, music, drama, and history — all woven into a single cosmic curriculum free of rigid subject silos." },
            { icon: "✟", title: "Faith Formation", body: "Daily student-led liturgical prayer, weekly Catechesis of the Good Shepherd, biweekly Mass, and quarterly Eucharistic adoration shape a life anchored in Christ." },
            { icon: "🎭", title: "Arts & Drama", body: "Calligraphy, art appreciation, period costumes, nature drawing, music fundamentals, recorder basics, and an annual dramatic production cultivate the full aesthetic imagination." },
            { icon: "🔭", title: "Nature & Science", body: "Earth Science, Astronomy, Biology, Chemistry, Nutrition, and Environmental Science — anchored in outdoor nature study with drawing, observation, and scientific skill-building." },
            { icon: "🔨", title: "Practical Life & Trades", body: "Mechanical skills, carpentry, and home repair are taught at upper levels — honoring Montessori's conviction that all noble work requires both head and hands working together." },
          ].map(({ icon, title, body }) => (
            <div className="program-card reveal" key={title}>
              <span className="icon">{icon}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TUITION */}
      <section className="tuition" id="tuition">
        <div className="tuition-text reveal">
          <div className="section-label">Tuition & Enrollment</div>
          <div className="gold-line" />
          <h2>Accessible Education, Rooted in Work</h2>
          <p>We believe a quality Montessori education should be within reach of every family. For older students, the work-tuition model means no tuition at all — their labor is their fee.</p>
          <p>A one-time <strong>book and supply fee of $400</strong> applies to all students. Financial needs are discussed individually — no family turned away for lack of funds.</p>
          <p>Classes for ages 10–11 meet <strong>Tuesday–Thursday, 8:30–3:30</strong>. Ages 12–13 meet <strong>Tuesday–Friday, 8:30–3:30</strong> plus Monday farm work.</p>
          <a className="cta-btn cta-btn-primary" href="#inquire" style={{ marginTop: "1.5rem", display: "inline-flex" }}>
            Secure Your Child's Spot →
          </a>
        </div>
        <div className="tuition-cards reveal">
          <div className="tuition-card">
            <div className="tuition-card-label">
              Grades 4–6 (Ages 10–11)
              <span>Tue–Thu · 3 days/week</span>
            </div>
            <div className="tuition-card-price">$1,100<span style={{ fontSize: "1rem", color: "var(--parchment)" }}>/semester</span></div>
          </div>
          <div className="tuition-card">
            <div className="tuition-card-label">
              Grades 7–8 (Ages 12–13)
              <span>Tue–Fri + Monday farm · Work-Tuition</span>
            </div>
            <div className="tuition-card-price" style={{ fontSize: "1.4rem" }}>No Tuition</div>
          </div>
          <div className="tuition-card">
            <div className="tuition-card-label">
              Book & Supply Fee
              <span>All students · One-time per year</span>
            </div>
            <div className="tuition-card-price">$400</div>
          </div>
        </div>
      </section>

      {/* QUOTES MARQUEE */}
      <div className="quotes-strip" aria-label="Montessori quotes">
        <div className="quotes-track">
          {[
            "Help us, O God, to enter into the secret of childhood, so that we may know, love and serve the child...",
            "Men with hands and no head, and men with head and no hands, are equally out of place in the modern community.",
            "All work is noble; the only ignoble thing is to live without working.",
            "One test of the correctness of educational procedure is the happiness of the child.",
            "We shall walk together on this path of life, for all things are part of the universe and are connected with each other.",
            "Help us, O God, to enter into the secret of childhood, so that we may know, love and serve the child...",
            "Men with hands and no head, and men with head and no hands, are equally out of place in the modern community.",
            "All work is noble; the only ignoble thing is to live without working.",
            "One test of the correctness of educational procedure is the happiness of the child.",
            "We shall walk together on this path of life, for all things are part of the universe and are connected with each other.",
          ].map((q, i) => (
            <div className="quote-item" key={i}>{q}</div>
          ))}
        </div>
      </div>

      {/* LEAD CAPTURE FORM */}
      <section className="lead-form-section" id="inquire">
        <div className="lead-form-inner">
          <div className="lead-form-copy reveal">
            <div className="section-label" style={{ color: "var(--gold)" }}>Enrollment Open</div>
            <div className="gold-line" />
            <h2>Help your child <em>MAP</em> out a life of purpose</h2>
            <p>Classes begin August 25, 2026. We welcome students of all backgrounds — all faiths or none. No child will be turned away for financial hardship.</p>
            <div className="urgency-note">
              ✦ Enrollment is limited to 10 students per year ✦
            </div>
            <p style={{ marginTop: "1.5rem", fontSize: "0.9rem", opacity: 0.7 }}>
              <em>The administrator, MaryAn, is a mother of six, veteran, healthcare professional, and farmer who has homeschooled, started cooperatives, and spent years preparing to guide the next generation.</em>
            </p>
          </div>
          <div className="reveal">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* FAITH & FARMING */}
      <section className="pillars" id="faith">
        <div className="pillars-inner">
          <div className="pillar reveal">
            <span className="pillar-icon">⛪</span>
            <div className="section-label">Faith</div>
            <div className="gold-line" />
            <h2>The Catechesis of the Good Shepherd</h2>
            <p>This 70-year ecumenical program draws students to the Heart of Jesus through carefully prepared atrium materials, Scripture, liturgy, and prayer — meeting once per week in a quiet, contemplative setting.</p>
            <p>Saints, prophets, and men and women of virtue are studied in the context of a living chronological timeline — from Moses and Isaiah through the Church Fathers and into the modern day.</p>
            <p>Our daily rhythm opens and closes with student-led prayer services patterned after the Liturgy of the Mass, with Bible readings, Church Fathers, and sacred music.</p>
            <div className="site-photo-frame" style={{ marginTop: "2rem" }}>
              <img src={imgTimeline} alt="Montessori history timeline materials" className="site-photo" />
            </div>
          </div>
          <div className="pillar reveal">
            <span className="pillar-icon">🌾</span>
            <div className="section-label">Farming</div>
            <div className="gold-line" />
            <h2>Regenerative Agriculture as Formation</h2>
            <p>The United States has lost half its farmers in 20 years. Two-thirds of those still farming are over 55. We believe the next generation must learn to grow food — not as nostalgia, but as stewardship of creation and human dignity.</p>
            <p>Students follow the lead of innovative regenerative farmers, learning profitable small-scale methods that can sustain families and communities. As Pope Benedict XVI reminded us: nourishment touches the fundamental right to life.</p>
            <p>St. Hildegard of Bingen — herbalist, prophetess, and gardener — prophesied a future time of <em>Viriditas</em>, a great Greenness. We take that vision seriously.</p>
            <div className="site-photo-frame" style={{ marginTop: "2rem" }}>
              <img src={imgBooks} alt="Regenerative farming books" className="site-photo" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials" id="stories">
        <div className="testimonials-header reveal">
          <div className="section-label">Student Stories</div>
          <div className="gold-line-center" />
          <h2>Lives Changed</h2>
        </div>
        <div className="testimonials-grid">
          {[
            { text: "She never finished school but found stable work and became a talented horsewoman. The program gave her a foundation no other school had offered — and she carried it with her.", name: "Agatha — Grade 4 through 10" },
            { text: "She was always at the principal's office. After joining the School of Our Lady, she graduated from public high school with strong marks in Spanish — a language she began here.", name: "Erika — Works in Hospitality" },
            { text: '"The School of Our Lady turned her life around." She came on a court order having attended only 2 days of school the prior year — and left inspired to pursue nursing.', name: "Nelly — Her Grandmother's Words" },
            { text: "A video game addict required to leave electronics at home. Project-based work revealed a new vision of education. He memorized the Nunc Dimittis and pursued Latin for a future in medicine.", name: "George — Aspiring Medical Professional" },
            { text: "She came because her mother wanted Catholic school. She never smiled in public school. The joy she discovered here was remarkable — and she remains active in her parish to this day.", name: "Lily — Active Parishioner" },
            { text: "This program has operated since 2012 as the School of Our Lady. Each student is received as a unique vocation — not a problem to be managed, but a soul to be formed.", name: "MaryAn — Administrator", dark: true },
          ].map(({ text, name, dark }) => (
            <div
              className="testimonial-card reveal"
              key={name}
              style={dark ? { background: "var(--forest)", borderBottomColor: "var(--gold)" } : {}}
            >
              <p style={dark ? { color: "var(--parchment)" } : {}}>{text}</p>
              <div className="name" style={dark ? { color: "var(--gold-lt)" } : {}}>{name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ADMISSIONS */}
      <section className="admissions" id="admissions">
        <div className="admissions-inner">
          <div className="reveal">
            <div className="section-label" style={{ color: "var(--gold)" }}>How to Enroll</div>
            <div className="gold-line" />
            <h2>Admissions Process</h2>
            <p>We welcome students of all backgrounds — all faiths or none. Students with intellectual or physical differences are warmly invited. Our process is simple and personal.</p>
            <ol className="admissions-steps">
              <li><span className="step-num">1</span><span>Contact the administrator by phone or email to introduce your family and schedule a visit.</span></li>
              <li><span className="step-num">2</span><span>Student completes a math placement test (RightStart™) and an oral spelling assessment to determine level.</span></li>
              <li><span className="step-num">3</span><span>Submit copies of prior academic or standardized test results (Seton Educational or equivalent accepted).</span></li>
              <li><span className="step-num">4</span><span>Complete the enrollment application with the $400 book and supply fee to secure your student's place.</span></li>
              <li><span className="step-num">5</span><span>Discuss financial arrangements as needed — no family will be turned away for financial hardship alone.</span></li>
            </ol>
          </div>
          <div className="reveal">
            <div className="section-label" style={{ color: "var(--gold)" }}>Get in Touch</div>
            <div className="gold-line" />
            <h2>Ready to Begin?</h2>
            <p>Help your child MAP out a solid, faith-filled life in Christ Jesus. Classes begin <strong style={{ color: "var(--gold-lt)" }}>August 25, 2026</strong>. Enrollment is limited to 10 students.</p>
            <div className="admissions-cta">
              <a className="cta-btn cta-btn-primary" href="tel:5408107814">📞 Call 540-810-7814</a>
              <a className="cta-btn cta-btn-outline" href="mailto:QueenofPeaceMAP@proton.me">✉ QueenofPeaceMAP@proton.me</a>
              <a className="cta-btn cta-btn-outline" href="#inquire" style={{ borderColor: "rgba(184,147,58,0.5)" }}>✦ Request Information Form</a>
            </div>
            <div className="contact-info">
              <div>📍 Point Marion, PA – Morgantown, WV Area</div>
              <div>🗓 Parents may visit any time after Oct. 15</div>
              <div>🌐 <a href="http://christthekingep.wordpress.com" target="_blank" rel="noopener noreferrer">christthekingep.wordpress.com</a></div>
            </div>
          </div>
        </div>
      </section>

      {/* CURRICULUM TABLE */}
      <section className="curriculum" id="curriculum">
        <div className="curriculum-header reveal">
          <div className="section-label">Full Curriculum Overview</div>
          <div className="gold-line-center" />
          <h2>A Classical Education Across All Ages</h2>
        </div>
        <div className="table-wrap reveal">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Ages 3–6 · Preschool</th>
                <th>Ages 6–9 · Early Grammar</th>
                <th>Ages 9–12 · Upper Grammar</th>
                <th>Ages 12–15 · Logic</th>
                <th>Ages 15–18 · Rhetoric</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["English", "Oral Language, Phonics intro, Poetry, Rhyming", "Phonics, Spelling, Beginning Composition, Handwriting", "Spelling, Advanced Phonetics, Stylistic Composition, Grammar, Calligraphy", "Literary styles & forms of composition", "Research papers & proper citations"],
                ["Mathematics", "Level A–B", "Levels A–D, Math Games", "Levels D–F, Math Games", "Geometry, Trig., Algebra I/II", "Algebra I/II, Bookkeeping, Statistics, Calculus or Physics"],
                ["Language", "Conversational Spanish", "Latin, Latin Roots & Hymns", "Latin & Grammar, Greek Roots", "Latin / Greek", "Modern Language"],
                ["Science", "Plant & Animal Kingdom, Botany", "Nature Study, Astronomy, Insects, Birds", "Trees, Natural History, History of Medicine", "Physics intro, General Chemistry, General Biology", "Physics, Earth Science, Elective"],
                ["Social Studies", "Occupations where I live", "American History, U.S. States (1300–present)", "Ancient/O.T., Roman/N.T., Medieval", "World Cultures, Ancient, Church History", "American 1300–1900, American 1900–1950, Modern"],
              ].map(([subject, ...cols]) => (
                <tr key={subject}>
                  <td>{subject}</td>
                  {cols.map((c, i) => <td key={i}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FINAL CTA with full-bleed background image */}
      <section className="final-cta-section reveal">
        <img src={imgBanner} alt="" className="final-cta-bg" aria-hidden="true" />
        <div className="final-cta-overlay" />
        <div className="final-cta-content">
          <div className="section-label" style={{ color: "var(--gold-lt)" }}>Don't Wait</div>
          <div className="gold-line-center" style={{ background: "linear-gradient(90deg, transparent, var(--gold-lt), transparent)" }} />
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 300, color: "var(--cream)", marginBottom: "1rem", maxWidth: "700px", margin: "0 auto 1rem" }}>
            Enrollment closes when 10 students are enrolled
          </h2>
          <p style={{ fontFamily: "Crimson Pro, serif", fontSize: "1.15rem", color: "var(--parchment)", maxWidth: "540px", margin: "0 auto 2.5rem", opacity: 0.9 }}>
            Give your child a formation that lasts a lifetime — faith, scholarship, and the dignity of real work.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a className="cta-btn cta-btn-primary" href="#inquire" style={{ fontSize: "0.78rem", padding: "1.1rem 2.5rem" }}>Request Information →</a>
            <a className="cta-btn" href="tel:5408107814" style={{ fontSize: "0.78rem", padding: "1.1rem 2.5rem", background: "transparent", border: "1px solid var(--gold-lt)", color: "var(--gold-lt)" }}>📞 Call 540-810-7814</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">✟ Queen of Peace Montessori Adolescent Program ✟</div>
        <div className="footer-motto">Pax et Reconcilatio — Peace and Reconciliation</div>
        <div className="footer-links">
          <a href="#mission">Mission</a>
          <a href="#programs">Programs</a>
          <a href="#faith">Faith & Farm</a>
          <a href="#stories">Stories</a>
          <a href="#admissions">Admissions</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#inquire">Enroll</a>
          <a href="mailto:QueenofPeaceMAP@proton.me">Email Us</a>
        </div>
        <div className="footer-copy">© 2026 School of Our Lady, Queen of Peace and Reconciliation, Inc. — 540-810-7814</div>
      </footer>
    </>
  );
}
