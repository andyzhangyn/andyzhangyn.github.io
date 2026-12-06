import type { Metadata } from "next";
import Link from "next/link";
import katex from "katex";

const remainingSchedule = [
  {
    date: "2026-10-09",
    label: "Friday, October 9",
    noSeminar: "Geometric Representation Theory and 3d Mirror Symmetry workshop (October 5–9).",
  },
  {
    date: "2026-10-16",
    label: "Friday, October 16",
    speaker: "Ansuman Chandra Bardalai",
    title: "Functions on the almost-commuting stack",
    abstract: (
      <>
        The almost-commuting stack is the moduli of triples (g,X,q), where g is a
        group element, X is a Lie algebra element, and q is a scalar, such that
        g<sup>−1</sup>Xg = qX. We compute the dg-algebra of G<sup>∨</sup>-invariant
        functions on the almost-commuting stack as a graded dg-algebra over
        k[q,1/q]. In other words, we calculate the pushforward of the structure
        sheaf to G<sub>m</sub>/G<sub>m</sub>. Away from roots of unity, this
        k[q,1/q]-dga agrees with O(T<sup>∨</sup>)<sup>W</sup>[q,1/q], while at
        q = 1, there are derived corrections with nonzero grading degree. Unlike
        the related work of Li-Nadler-Yun on the multiplicative commuting stack,
        or of BenZvi-Chen-Helm-Nadler on coherent Springer theory, our approach
        does not require any form of Bezrukavnikov&apos;s equivalence. Instead,
        the primary technical input is a categorification of the Schur
        orthogonality relations / Hirzebruch-Riemann-Roch theorem, which is
        extracted from an adjointability criterion for doubly oplax-twisted
        topological field theories.
      </>
    ),
  },
  {
    date: "2026-10-23",
    label: "Friday, October 23",
    noSeminar: "Motivic Homotopy Theory: Connections and Applications workshop (October 19–23).",
  },
  { date: "2026-10-30", label: "Friday, October 30", noSeminar: true },
  {
    date: "2026-11-06",
    label: "Friday, November 6",
    speaker: "Tudor-Ioan Caba",
    title: "Rozansky-Witten theory as a once-extended 3D TFT",
    abstract: (
      <>
        Given a symplectic variety X over a field of characteristic zero, I will
        explain how to construct a once-extended 3D TFT whose category of line
        operators is QCoh(X), 2-periodified, braided using a Drinfeld
        associator. This provides a mathematical formalization of the 3-2-1
        part of the Rozansky-Witten theory of X. I will explain the necessity
        of 2-periodification, the role played by the six functor formalism for
        QCoh and the input provided by the Kontsevich integral.
      </>
    ),
    venueNote: "All seminars must take place in the Eisenbud Auditorium this week.",
  },
  {
    date: "2026-11-09",
    label: "Monday, November 9",
    dateNote: "Rescheduled from Friday, November 13",
    speaker: <Link href="/">Yuanning Zhang</Link>,
    title: "Harder–Narasimhan filtration of torsion F-gauges",
    abstract: (
      <>
        After inverting p, F-gauges over a perfect field are governed by
        Dieudonné–Manin theory. What structure remains on the torsion side? I
        will begin with the historical background, focusing on Ekedahl&apos;s
        work on F-gauges and his half-integer-indexed filtration on diagonal
        dominoes. I will then explain how refining this filtration leads to a
        Harder–Narasimhan theory for torsion coherent F-gauges and a
        classification of stable objects and semistable categories at each
        rational slope.
      </>
    ),
    venueNote: "Eisenbud Auditorium, SLMath.",
  },
  {
    date: "2026-11-20",
    label: "Friday, November 20",
    speaker: <a href="https://yo264.user.srcf.net/">Yuji Okitani</a>,
    title: "Microlocal perverse schobers",
    abstract: (
      <>
        Perverse schobers are a categorification of perverse sheaves introduced
        in 2014 by Kapranov–Schechtman. In this talk, I will discuss recent
        progress on understanding microlocal perverse schobers, through analogy
        with the microlocal sheaves of Kashiwara–Schapira. Such objects are
        expected to model boundary conditions on the A-side of 3d mirror
        symmetry, in a proposal put forward by Gammage–Hilburn–Mazel-Gee.
      </>
    ),
  },
  {
    date: "2026-11-27",
    label: "Friday, November 27",
    noSeminar: "SLMath is closed for Thanksgiving (November 26–27).",
  },
  {
    date: "2026-12-04",
    label: "Friday, December 4",
    speaker: "Swapnil Garg",
    title: "Root stacks via 3d mirror symmetry, and categorical representation theory for SODs",
    abstract: (
      <>
        Using window theory, Bodzenta–Donovan showed that for the derived
        category of a root stack{" "}
        <span dangerouslySetInnerHTML={{
          __html: katex.renderToString(String.raw`\sqrt[n]{X/D}`, { output: "mathml" }),
        }} />,
        the standard semiorthogonal decomposition (into copies of Coh(X) and
        Coh(D)) is 2n-periodic under mutation. Using categorical representation
        theoretic results of Ben-Zvi–Francis–Nadler and Ben-Zvi–Nadler–Preygel
        applied to SODs, we give a new proof of SOD existence+periodicity. In
        particular, we can reframe the root stack construction as an endofunctor
        on the 2-category 2Perf(A<sup>1</sup>/G<sub>m</sub>). We generalize this
        endofunctor to one on 2Coh<sub>L</sub>(A<sup>1</sup>/G<sub>m</sub>) and
        interpret it as a pullback (with respect to a map from A<sup>1</sup>/G<sub>m</sub>{" "}
        to itself) on the B-side of the 3d mirror symmetry equivalence of
        Gammage–Hilburn–Mazel-Gee. We also show that the pullback is equivalent
        to a pushforward of perverse schobers on the A-side, giving another
        explanation of periodicity (of the above SOD) via a simple decomposition
        of an A-side Lagrangian skeleton. Based on joint work with Ruoxi Li and
        Yuji Okitani.
      </>
    ),
  },
  {
    date: "2026-12-09",
    label: "Wednesday, December 9",
    speaker: <a href="https://commack.math.stonybrook.edu/~shuogao/">Shuo (Spencer) Gao</a>,
    title: "Total Cohomology of Hilbert schemes of Orbisurfaces",
    abstract: (
      <>
        We will give a quick overview of Nakajima&apos;s Fock space description
        of the total cohomology of Hilbert schemes of ordinary surfaces. We
        will then introduce the distinct behaviour of the total cohomology
        for different local inertia, and how each naive unifying guess failed.
        Finally, we provide a Hall-algebraic framework which partially answers
        a question raised by Gusein-Zade and his collaborators in 2010.
      </>
    ),
  },
  {
    date: "2026-12-11",
    label: "Friday, December 11",
    speaker: <a href="https://jacoberl.github.io/">Jacob Erlikhman</a>,
    title: "Kashiwara's Lemma for Potent D-modules",
    abstract: (
      <>
        On stacks there is a richer version of D-modules, dubbed &quot;potent
        D-modules&quot; in the 2025 ICM address of Ben-Zvi-Nadler, which
        decompletes at equivariant parameters, analogous to how equivariant
        K-theory decompletes equivariant cohomology. In this talk, I will
        explain what potent D-modules are and show that potent D-modules on
        a broad class of geometric stacks satisfy Kashiwara&apos;s lemma: If{" "}
        <i>Z</i> is a closed substack of a nice geometric stack <i>X</i>, then
        the inclusion <i>i</i>: <i>Z</i> → <i>X</i> induces a fully faithful
        functor{" "}
        <span dangerouslySetInnerHTML={{
          __html: katex.renderToString(
            String.raw`\mathcal{D}^{\text{pot}}(Z) \to \mathcal{D}^{\text{pot}}(X)`,
            { output: "mathml" },
          ),
        }} />,
        whose essential image is the subcategory of potent D-modules on <i>X</i>{" "}
        supported on <i>Z</i>. If time permits, I will discuss a six-functor
        formalism for potent D-modules and applications to representation
        theory. This talk is based on joint work with Kendric Schefers.
      </>
    ),
  },
  {
    date: "2026-12-18",
    label: "Friday, December 18",
    speaker: <a href="https://ruoxilrx.github.io/">Ruoxi Li</a>,
  },
];

export const metadata: Metadata = {
  title: "SLMath graduate student seminar",
  description:
    "Fall 2026 schedule for the SLMath graduate student seminar and mini workshops.",
  alternates: { canonical: "/seminar/slmath/" },
};

export default function SLMathSeminarPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main className="content-page slmath-page" id="main-content">
        <div className="wrapper content-page-wrapper">
          <p className="slmath-back"><a href="/seminar/">← All seminars</a></p>
          <header className="content-page-header slmath-banner">
            <p className="slmath-eyebrow">SLMath · Fall 2026</p>
            <h1>Graduate student seminar</h1>
            <p className="slmath-intro">Organizers: <a href="https://sites.google.com/husky.neu.edu/beserra-erika">Erika Beserra</a> and <Link href="/">Yuanning Zhang</Link>.</p>
          </header>

          <p>Welcome! This is the webpage for the SLMath graduate student seminar and mini workshops in Fall 2026.</p>
          <p><strong>Usually Fridays, 10–11 am</strong> · Eisenbud Auditorium, SLMath.</p>
          <h2 className="academic-section-title">Schedule</h2>
          <div className="seminar-schedule">
            <article className="seminar-event" aria-labelledby="sept-11-title">
              <div className="seminar-event-date">
                <time dateTime="2026-09-11">Friday, September 11</time>
                <span>11 am–12 pm</span>
                <span className="academic-note"><em>Note the time change</em></span>
              </div>
              <div>
                <h2 id="sept-11-title">Quantum Groups and KLR Algebras</h2>
                <p className="slmath-speaker"><a href="https://sites.google.com/husky.neu.edu/beserra-erika">Erika Beserra</a></p>
                <p className="slmath-abstract" id="erika-abstract">
                  <strong>Abstract.</strong> We will introduce the negative half of
                  the quantum group, discuss a positivity question, and walk
                  through the idea of the proof of positivity of the canonical
                  bases through categorification via KLR algebras. If there is
                  remaining time, we will introduce cyclotomic quotients of KLR
                  algebras, and their generalizations, KLRW algebras.
                </p>
              </div>
            </article>
            <article className="seminar-event" aria-labelledby="sept-18-title">
              <div className="seminar-event-date">
                <time dateTime="2026-09-18">Friday, September 18</time>
                <span>10–11 am</span>
              </div>
              <div>
                <h2 id="sept-18-title">Higher 𝔸<sup>1</sup>-coverings</h2>
                <p className="slmath-speaker">Marco Giustetto</p>
                <p className="slmath-abstract" id="marco-abstract">
                  <strong>Abstract.</strong> We will give a (very) quick overview of
                  Morel&apos;s theory of 𝔸<sup>1</sup>-coverings and discuss some of
                  its applications — for instance, motivic knots. We will then
                  introduce 𝔸<sup>1</sup>-<i>n</i>-coverings, present a classification
                  theorem for them — analogous to the topological classification
                  of coverings — and give a variety of examples. Finally, we will
                  answer a question of Morel on a geometric criterion for
                  recognizing 𝔸<sup>1</sup>-coverings between schemes over a field.
                  This is based on joint work with Thor Wittich.
                </p>
              </div>
            </article>
            <article className="seminar-event" aria-labelledby="workshop-title">
              <div className="seminar-event-date">
                <span><time dateTime="2026-09-23">September 23</time>–<time dateTime="2026-09-25">25</time></span>
                <span>Wednesday–Friday</span>
                <span>10–11 am &amp; 1–2 pm</span>
              </div>
              <div>
                <p className="seminar-event-kind">Mini Workshop</p>
                <h2 id="workshop-title"><a href="/q-de-rham-workshop/">q-de Rham cohomology and Habiro rings</a></h2>
              </div>
            </article>
            <article className="seminar-event" aria-labelledby="oct-2-title">
              <div className="seminar-event-date">
                <time dateTime="2026-10-02">Friday, October 2</time>
                <span>10–11 am</span>
              </div>
              <div>
                <h2 id="oct-2-title">Relative Kazhdan Lusztig isomorphism for GL₂ₙ/Sp₂ₙ</h2>
                <p className="slmath-speaker">
                  <a href="https://sites.google.com/view/guyshtotland/home">Guy Shtotland</a>
                </p>
                <p className="slmath-abstract">
                  <strong>Abstract.</strong> The Kazhdan Lusztig isomorphism, which
                  relates the affine Hecke algebra of a p-adic group to the
                  equivariant K-theory of the Steinberg variety of its Langlands
                  dual, played a key role in the proof of the Deligne Langlands
                  conjecture on the classification of tamely ramified irreducible
                  representations. For a spherical variety X, we can construct two
                  modules over the affine Hecke algebra: the first by considering
                  Iwahori invariant functions on X, and the second using relative
                  Langlands duality and equivariant K-theory. It is natural to
                  expect a relationship between these modules. I will discuss this
                  relationship for X = GL₂ₙ/Sp₂ₙ and its application to the study
                  of distinguished representations.
                </p>
              </div>
            </article>
            {remainingSchedule.map((event) => (
              <article className="seminar-event" key={event.date} aria-labelledby={`seminar-${event.date}`}>
                <div className="seminar-event-date">
                  <time dateTime={event.date}>{event.label}</time>
                  {!event.noSeminar && <span>10–11 am</span>}
                  {event.dateNote && <span className="academic-note"><em>{event.dateNote}</em></span>}
                </div>
                <div>
                  <h2 id={`seminar-${event.date}`}>{event.noSeminar ? "No seminar" : (event.title ?? "Topic TBA")}</h2>
                  {event.noSeminar ? (
                    typeof event.noSeminar === "string" && <p>{event.noSeminar}</p>
                  ) : (
                    <>
                      <p className="slmath-speaker">{event.speaker ?? "Speaker TBA"}</p>
                      {event.abstract && <p className="slmath-abstract"><strong>Abstract.</strong> {event.abstract}</p>}
                      {event.venueNote && <p className="academic-note">{event.venueNote}</p>}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
