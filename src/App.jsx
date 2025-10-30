import { useContext, useState } from 'react'
import SignUp from './components/SignUp'
import 'bootstrap/dist/css/bootstrap.css';
import Login from './components/Login';
import BloodBanks from './components/BloodBanks'
import RegisterDonor from './components/RegisterDonor.jsx'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import { mycontext } from "./contextapi/context.jsx"
import Layout from './pages/Layout.jsx'
import DonationRequest from './components/DonationRequest.jsx';
import SearchDonors from './components/SearchDonors.jsx';
import './assets/css/main.css';
import './assets/css/auth.css';

function App() {
  

  const {user}=useContext(mycontext);

  //  const Auth = ({Component}) => {
  //   return (user) ? <Component/> : <Login/>;
  // }

  const RequireAuth = ({children}) => {
    return user ? children : <Navigate to="/" replace />;
  };

  return (
    <BrowserRouter>
        <Routes>
          {/*Normal Login*/}
          <Route path="/" element={<Login/>} />
          <Route path="/bloodbanks" element={<BloodBanks/>} />
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/dashboard" element={<RequireAuth><Layout/></RequireAuth>}>
            
            <Route path="bloodbanks" element={<BloodBanks/>} />
            <Route path="donationrequest" element={<DonationRequest/>} />
            <Route path="searchdonors" element={<SearchDonors/>} />
            <Route path="registerdonor" element={<RegisterDonor/>} />
          </Route>
          {/* <Route path="/registerasdonor" element={<RegisterAsDonor/>} /> */}

        </Routes>
      </BrowserRouter>
  )
}

export default App
