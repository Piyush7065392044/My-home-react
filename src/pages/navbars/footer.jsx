function Footer(){
    return (
        // <!-- ---------- FOOTER ---------- -->
<footer class="footer">
  <div class="footer__container">
    
    {/* <!-- Brand --> */}
    <div class="footer__brand">
      <h2>LuxEstate</h2>
      <p>Exclusive Homes. Timeless Luxury.</p>
    </div>

    {/* <!-- Links --> */}
    <div class="footer__links">
      <h4>Explore</h4>
      <a href="#">About Us</a>
      <a href="#">Properties</a>
      <a href="#">Contact</a>
      <a href="#">Privacy Policy</a>
    </div>

    {/* <!-- Contact --> */}
    <div class="footer__contact">
      <h4>Contact</h4>
      <p>+91 98765 43210</p>
      <p>lux@estate.com</p>
      <p>Mumbai, India</p>
    </div>

    {/* <!-- Newsletter --> */}
    <div class="footer__newsletter">
      <h4>Stay Updated</h4>
      <form class="subscribe">
        <input type="email" placeholder="Your email" required />
        <button type="submit">→</button>
      </form>
    </div>

    {/* <!-- Social --> */}
    <div class="footer__social">
      <h4>Follow</h4>
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
      <a href="#"><i class="fab fa-linkedin-in"></i></a>
    </div>

  </div>

  <div class="footer__bottom">
    <p>© 2025 LuxEstate. All Rights Reserved.</p>
  </div>
</footer>


    )
}
 export default Footer;
