import React from "react";

const Card = ({ allCampaigns, setOpenModel, setDonateCampaign, title }) => {
  const daysLeft = (deadline) => {
    const difference = new Date(deadline).getTime() - Date.now();
    const remainingDays = Math.ceil(difference / (1000 * 60 * 60 * 24));
    return remainingDays.toFixed(0);
  };
  return (
    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
      <p className="py-16 text-2xl font-bold leading-5">{title}</p>
      <div className="grid gap-5 lg:grid-cols-3 sm:max-w-sm sm:mx-auto lg:max-w-full">
        {allCampaigns?.map((campaign, i) => (
          <div
            key={i + 1}
            onClick={() => {
              setDonateCampaign(campaign);
              setOpenModel(true);
            }}
            className="cursor-pointer border overflow-hidden transition-shadow duration-300 hover:shadow-lg bg-white rounded"
          >
            <img
              src="https://images.pexels.com/photos/3228766/pexels-photo-3228766.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=2&amp;h=750&amp;w=1260"
              alt=""
              className="object-cover w-full h-64 rounded"
            />
            <div className="py-5 pl-2">
              <p className="mb-2 text-xs font-semibold text-gray-600 uppercase">
                Days Left: {daysLeft(campaign.deadline)}
              </p>
              <a
                href="/"
                aria-label="Article"
                className="inline-block mb-3 text-black transition-colors duration-200 hover:text-deep-purple-accent-700"
              >
                <p className="mb-2 text-2xl font-semibold leading-5">
                  {campaign.title}
                </p>
              </a>
              <p className="mb-4 text-gray-700">{campaign.description}</p>
              <div className="flex space-x-4">
                <p className="font-semibold text-gray-700">
                  Target: {campaign.amount} ETH
                </p>
                <p className="font-semibold text-gray-700">
                  Raised: {campaign.amountRaised} ETH
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
