import { Route, Routes } from "react-router-dom";
import Bridegroom from "./components/Bridegroom";
import Countdown from "./components/Countdown";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Organization from "./components/Organization";
import RSVP from "./components/RSVP";
import Seeyou from "./components/Seeyou";
import Sidebar from "./components/Sidebar";
import Story from "./components/Story";
import Where from "./components/Where";
import Register from "./components/User/Register";

function App() {
  return (
    <>
      <Sidebar />
      <div id="oliven-main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header id="home" />
                <Bridegroom id="couple" />
                <Countdown />
                <Story id="story" />
                <Seeyou id="seeyou" />
                <Organization id="organization" />
                <Gallery id="gallery" />
                <Where id="whenwhere" />
                <RSVP id="rsvp" />
             
              </>
            }
          />
          <Route path="/register" element={<Register />} />
          
        </Routes>
                <Footer />

      </div>
    </>
  );
}


export default App;
