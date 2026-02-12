export default function Home() {
  return (
    <section className="home section" id="home">
      <div className="home_container container grid">
        <img src="/assets/img/home-img.png" alt="Learn cake decorating" className="home_img" />

        <div className="home_data">
          <h1 className="home_title">
            Where Cakes
            <div>
              <img src="/assets/img/small-cake-img.png" alt="" />
              Come to Life
            </div>
          </h1>

          <p className="home_description">
            Join hands-on cake workshops—from buttercream basics to wedding cakes. 
            New sessions open every month. Reserve your spot and start creating.
          </p>

          <a href="#workshops" className="button">
            View Workshops <i className="ri-arrow-right-line" />
          </a>
        </div>
      </div>

      <img src="/assets/img/leaf-branch-2.png" alt="" className="home_leaf-1" />
      <img src="/assets/img/leaf-branch-4.png" alt="" className="home_leaf-2" />
    </section>
  )
}
