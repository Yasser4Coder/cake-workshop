export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container container grid">
        <div>
          <a href="#home" className="footer_logo">
            <img src="/assets/img/cake_logo.png" alt="logo" />
            Cake Workshop
          </a>
          <p className="footer_description">
            Learn, bake, and create. <br />
            We announce new workshops <br />
            regularly—register and join us.
          </p>
        </div>
        <div className="footer_content">
          <div>
            <h3 className="footer_title">Main Menu</h3>
            <ul className="footer_links">
              {['About', 'Workshops', 'Schedule', 'Contact'].map((label) => (
                <li key={label}>
                  <a href={label === 'Workshops' || label === 'Schedule' ? '#workshops' : label === 'Contact' ? '#newsletter' : '#about'} className="footer_link">{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer_title">Information</h3>
            <ul className="footer_links">
              {['Contact', 'FAQ', 'Gallery', 'Register'].map((label) => (
                <li key={label}>
                  <a href={label === 'Register' ? '#register' : '#'} className="footer_link">{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer_title">Studio</h3>
            <ul className="footer_links">
              <li className="footer_information">
                5331 Rexford Court <br />
                Montgomery AL 36116
              </li>
              <li className="footer_information">Workshop days: 9AM – 5PM</li>
            </ul>
          </div>
          <div>
            <h3 className="footer_title">Social Media</h3>
            <div className="footer_social">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="footer_social-link">
                <i className="ri-facebook-circle-fill" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="footer_social-link">
                <i className="ri-instagram-fill" />
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="footer_social-link">
                <i className="ri-twitter-fill" />
              </a>
            </div>
          </div>
        </div>
        <img src="/assets/img/leaf-3.png" alt="" className="footer_leaf-small" />
        <img src="/assets/img/leaf-branch-4.png" alt="" className="footer_leaf" />
      </div>
      <div className="footer_info container">
        <div className="footer_card">
          <img src="/assets/img/footer-card-1.png" alt="" />
          <img src="/assets/img/footer-card-2.png" alt="" />
          <img src="/assets/img/footer-card-3.png" alt="" />
          <img src="/assets/img/footer-card-4.png" alt="" />
        </div>
        <span className="footer_copy">&#169; Cake Workshop. All rights reserved.</span>
      </div>
    </footer>
  )
}
