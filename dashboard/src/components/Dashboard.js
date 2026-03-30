import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";
import ProfileSettings from "./ProfileSettings";
import HelpSupport from "./HelpSupport";
import IPOs from "./IPOs";
import Wallet from "./Wallet";
const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/profile" element={<ProfileSettings />} />
          <Route path="/help" element={<HelpSupport />} />
          <Route path="/IPOs" element={<IPOs />} />
          <Route path="/wallet" element={<Wallet/>} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
