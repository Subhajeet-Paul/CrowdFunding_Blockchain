import React,{useEffect,useState,useContext}from "react";
import {CrowdFundingContext} from "../Context/CroudFunding";
import { Hero,Card,PupUp } from "../Components";


const index = () => {

  const {
    titleData,
    getCampaigns,
    createCampaign,
    donate,
    getUserCampaigns,
    getDonations
    
  } = useContext(CrowdFundingContext);

  const [allCampaigns,setAllCampaigns] = useState();
  const [userCampaigns,setUserCampaigns] = useState();

  useEffect(() => {
    const getCampaignData =getCampaigns();
    const userCampaignData = getUserCampaigns();

    return async ()=>{
      const allData = await getCampaignData;
      const userData = await userCampaignData;
      setAllCampaigns(allData);
      setUserCampaigns(userData);
    }
    
  },[])

  // DONATE POPUP MODEL
  const [openModel,setOpenModel] = useState(false);
  const [donateCampaign,setDonateCampaign] = useState();
  
    
  return (
    <>
    <Hero
    titleData={titleData}
    createCampaign={createCampaign}
    />
    <Card
    title="All Campaigns"
    allCampaigns={allCampaigns}
    setOpenModel={setOpenModel}
    setDonateCampaign={setDonateCampaign}
    />
    <Card
    title="User Campaigns"
    allCampaigns={userCampaigns}
    setOpenModel={setOpenModel}
    setDonateCampaign={setDonateCampaign}
    />
    {openModel && (
      <PupUp
      openModel={openModel}
      setOpenModel={setOpenModel}
      donate={donate}
      donateCampaign={donateCampaign}
      />
    )}
    </>
  );
};

export default index;
