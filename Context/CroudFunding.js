import React,{useState, useEffect} from "react";
import Web3Modal from "web3modal";
import {ethers} from "ethers";

//INTERNAL IMPORTS  
import {CrowdFundingABI,CrowdFundingAddress} from "./contants";

//FETCHING SMART CONTRACT
const fetchContract = (signerOrProvider) => new ethers.Contract(CrowdFundingAddress,CrowdFundingABI,signerOrProvider);

export const CrowdFundingContext = React.createContext();

export const CrowdFundingProvider = ({children}) => {
    const titleData= "Crowd Funding Contract";
    const [currentAccount,setCurrentAccount] = useState("");
    const [isLoading,setIsLoading] = useState(false);

    const createCampaign = async (campaign) => {
        const {title,description,amount,deadline} = campaign;
        const web3modal = new Web3Modal();
        const connection = await web3modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchContract(signer);
        try {
            setIsLoading(true);
            const transaction = await contract.createCampaign(
                currentAccount,
                title,
                description,
                ethers.utils.parseUnits(amount,18),
                new Date(deadline).getTime()
            );  
            await transaction.wait();
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    }

    const getCampaigns = async () => {
        const provider = new ethers.providers.JsonRpcProvider();
        const contract = fetchContract(provider);
        try {
            const campaigns = await contract.getCampaigns();
            const parsedCampaigns = campaigns.map((campaign,i) => ({
                owner: campaign.owner,
                title: campaign.title,
                description: campaign.description,
                target: ethers.utils.formatEther(campaign.target.toString()),
                deadline: campaign.deadline.toNumber(),
                amountCollected: ethers.utils.formatEther(
                    campaign.amountCollected.toString()
                ),
                pId: i,
            }));
            return parsedCampaigns;
        } catch (error) {
            console.log(error);
        }
    }


    const getUserCampaigns = async () => {
        const provider = new ethers.providers.JsonRpcProvider();
        const contract = fetchContract(provider);
        try {
            const allCampaigns = await contract.getCampaigns();
            const accounts = await window.ethereum.request({method:"eth_accounts"});
            const currentUser = accounts[0];
            const filteredCampaigns = allCampaigns.filter((campaign) => campaign.owner === currentUser);
            
            const userData = filteredCampaigns.map((campaign,i) => ({
                owner: campaign.owner,
                title: campaign.title,
                description: campaign.description,
                target: ethers.utils.formatEther(campaign.target.toString()),
                deadline: campaign.deadline.toNumber(),
                amountCollected: ethers.utils.formatEther(
                    campaign.amountCollected.toString()
                ),
                pId: i,
            }));
            return userData;
        } catch (error) {
            console.log(error);
        }
    }

    const donate = async (pId,amount) => {
        const web3modal = new Web3Modal();
        const connection = await web3modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchContract(signer);
        try {
            setIsLoading(true);
            const transaction = await contract.donateToCampaign(pId,{
                value: ethers.utils.parseEther(amount),
            });
            await transaction.wait();
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    }

    const getDonations= async (pId) => {
        const provider = new ethers.providers.JsonRpcProvider();
        const contract = fetchContract(provider);
        try {
            const donations = await contract.getDonations(pId);
            const numberOfDonations = donations[0].length;
            const parsedDonations = [];
            for(let i=0;i<numberOfDonations;i++){
                parsedDonations.push({
                    donator: donations[0][i],
                    donation: ethers.utils.formatEther(donations[1][i].toString()),
                });
            }
            return parsedDonations;
        } catch (error) {
            console.log(error);
        }
    }


    const checkIfWalletConnected = async () => {
        try {
            if(!window.ethereum) return setOpenError(true),setError("Please install MetaMask");
            const accounts = await window.ethereum.request({
                method:"eth_accounts"
            });
            if(accounts.length === 0){
                setOpenError(true);
                setError("Please connect to MetaMask");
            }else{
                setCurrentAccount(accounts[0]);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        checkIfWalletConnected();
    },[]);

    const connectWallet = async () => {
        try {
            if(!window.ethereum) return setOpenError(true),setError("Please install MetaMask");
            const accounts = await window.ethereum.request({
                method:"eth_requestAccounts"
            });
            setCurrentAccount(accounts[0]);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <CrowdFundingContext.Provider value={{
            currentAccount,
            connectWallet,
            createCampaign,
            getCampaigns,
            getUserCampaigns,
            donate,
            getDonations,
            titleData,
        }}>
            {children}
        </CrowdFundingContext.Provider>
    )
}