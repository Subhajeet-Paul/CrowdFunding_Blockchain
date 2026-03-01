import React from "react";

const Footer = () => {
  const productList = ["Market","ERC20 Token","Donation"];
  const contactList = ["support@cryptotoking.com","example@info.com","Contact Us"];
  const usefullLink = ["Home","About Us","Company Bio"];


  return (
    <footer className="text-center text-white backgroundMain lg:text-left">
      <div className="mx-6 py-10 text-center md:text-left ">
        <div className="grid-1 grid md:grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="">
            <h6 className="mb-4 flex justify-center items-center font-semibold uppercase md:justify-start">
              Crypto King
            </h6>
            <p className="">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat vel possimus repudiandae molestias facilis mollitia est nihil, earum minima fugiat?
            </p>

          </div>
          <div>
            <h6 className="mb-4 flex justify-center items-center font-semibold uppercase md:justify-start">
              Product
            </h6>
            {productList.map((item, i) => (
              <p key={i + 1} className="mb-4 flex justify-center items-center md:justify-start">
                <a href="#!">{item}</a>
              </p>
            ))}
          </div>
          <div>
            <h6 className="mb-4 flex justify-center items-center font-semibold uppercase md:justify-start">
              Useful Links
            </h6>
            {usefullLink.map((item, i) => (
              <p key={i + 1} className="mb-4 flex justify-center items-center md:justify-start">
                <a href="#!">{item}</a>
              </p>
            ))}
          </div>
          <div>
            <h6 className="mb-4 flex justify-center items-center font-semibold uppercase md:justify-start">
              Contact Us
            </h6>
            {contactList.map((item, i) => (
              <p key={i + 1} className="mb-4 flex justify-center items-center md:justify-start">
                <a href="#!">{item}</a>
              </p>
            ))}
          </div>
          
        </div>

      </div>
      <div className="flex justify-center items-center py-4 border-t border-gray-200">
        <p className="text-gray-500">© {new Date().getFullYear()} Crypto King. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
