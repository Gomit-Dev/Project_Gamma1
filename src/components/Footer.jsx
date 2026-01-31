import React from "react";
import contact1 from "../assets/mail_icon.svg";
import contact2 from "../assets/phone_icon.svg";
import sMedia1 from "../assets/social_media/instagram.svg";
import sMedia2 from "../assets/social_media/facebook.svg";
import sMedia3 from "../assets/social_media/twitter.svg";
import sMedia4 from "../assets/social_media/linkedin.svg";

function Footer() {
  return (
    <>
      <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
        <nav>
          <h6 className="footer-title">HeadOffice</h6>
          <a className="link link-hover">Mangaluru-575001</a>
        </nav>
        <nav>
          <h6 className="footer-title">Contact us</h6>
          <div className="flex gap-4">
            <img className="flex-1 w-5" src={contact1} alt="" />
            <a className="flex-1 ">sahgoomit20@gmail.com</a>
          </div>
          <div className="flex gap-4">
            <img className="flex-1 w-5" src={contact2} alt="" />
            <a className="flex-1 ">7500520659</a>
          </div>
        </nav>
        <nav>
          <h6 className="footer-title">Social Medias</h6>
          <div className="flex justify-between w-full gap-2">
            <a className="flex-1 link link-hover">
              <img src={sMedia1} alt="sMedia1" />
            </a>
            <a className="flex-1 link link-hover">
              <img src={sMedia2} alt="sMedia2" />
            </a>
            <a className="flex-1 link link-hove r">
              <img src={sMedia3} alt="sMedia3" />
            </a>
            <a className="flex-1 link link-hover">
              <img src={sMedia4} alt="sMedia4" />
            </a>
          </div>
        </nav>
        <form>
          <h6 className="footer-title">Newsletter</h6>
          <fieldset className="w-80">
            <label>Enter your email address</label>
            <div className="join">
              <input
                type="text"
                placeholder="username@site.com"
                className="input input-bordered join-item"
              />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </fieldset>
        </form>
      </footer>
      <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved by ACME
            Industries Ltd
          </p>
        </aside>
      </footer>
    </>
  );
}

export default Footer;
