import React, { useState, useEffect } from "react";

const PupUp = ({ setOpenModel, donate, donateCampaign, getDonations }) => {
  const [amount, setAmount] = useState("");
  const [allDonationData, setAllDonationData] = useState();

  const createDonation = async () => {
    try {
      const data = await donate(donateCampaign.pId, amount);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const donationListData = getDonations(donateCampaign.pId);
    return async () => {
      const donationData = await donationListData;
      setAllDonationData(donationData);
    };
  }, []);

  return (
    <>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative w-auto my-6 mx-auto max-w-3xl ">
          {/* {content} */}
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
            {/* {headers} */}

            <div className="flex items-start justify-between p-5 border-b border-solid border-slate-200 rounded-t">
              <h3 className="text-3xl font-semibold">{donateCampaign.title}</h3>
              <button
                onClick={() => setOpenModel(false)}
                className="p-1 ml-auto bg-transparent border-0 text-black float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
              >
                <span className="bg-transparent text-black h-6 w-6 text-2xl block outline-none focus:outline-none">
                  x
                </span>
              </button>
            </div>
            {/* {body} */}
            <div className="relative p-6 flex-auto">
              <p className="my-4 text-slate-500 text-lg leading-relaxed">
                {donateCampaign.description}
              </p>
              <input
                onChange={(e) => {
                  setAmount(e.target.value);
                }}
                placeholder="amount"
                required
                type="text"
                className="flex-grow w-full h-12 px-4 mb-2 transition duration-200 bg-white border border-gray-300 rounded shadow-sm appearance-none focus:outline-none focus:border-deep-purple-accent-400 focus:ring-deep-purple-accent-400 sm:text-sm"
                id="firstName"
                name="firstName"
              />
              {allDonationData?.map((donate, i) => (
                <p
                  key={i + 1}
                  className="my-4 text-slate-500 text-lg leading-relaxed"
                >
                  {i + 1}:{donate.donator} {""}
                  {donate.donator.slice(0, 35)}
                </p>
              ))}
            </div>

            {/* {footer} */}
            <div className="flex items-center justify-end p-6 border-t border-solid border-slate-200 rounded-b">
              <button
                onClick={() => setOpenModel(false)}
                className="px-6 py-2 text-sm font-medium text-gray-500 bg-gray-200 rounded hover:bg-gray-300"
              >
                Close
              </button>
              <button
                onClick={() => createDonation()}
                className="px-6 py-2 text-sm font-medium text-white bg-blue-500 rounded hover:bg-blue-600"
              >
                Donate
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default PupUp;
