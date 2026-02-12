export default function About() {
  return (
    <section className="about section" id="about">
      <div className="about_container container grid">
        <div className="about_data">
          <span className="section_subtitle">About Us</span>
          <h2 className="section_title about_title">
            <div>
              We Teach
              <img src="/assets/img/small-cake-img-1.png" alt="" />
            </div>
            Real Skills, Real Cakes
          </h2>

          <p className="about_description">
            Our workshops are small, hands-on sessions where you learn from experienced bakers. 
            Whether you're a beginner or want to level up, we announce new dates regularly—check 
            the workshops below and register to secure your place.
          </p>
        </div>
        <img src="/assets/img/cupcakes-1.png" alt="Cake workshop" className="about_img" />
      </div>
      <img src="/assets/img/leaf-3.png" alt="" className="about_img-1" />
      <img src="/assets/img/leaf-3.png" alt="" className="about_img-2" />
      <img src="/assets/img/leaf-branch-1.png" alt="" className="about_leaf" />
    </section>
  )
}
