import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// AUTH
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// CANDIDAT
import HomeCandidat from "./pages/candidat/Home";
import Offres from "./pages/candidat/Offres";
import OffreDetails from "./pages/candidat/OffreDetails";
import Candidatures from "./pages/candidat/Candidatures";
import Profile from "./pages/candidat/Profile";
import Settings from "./pages/candidat/Settings";
import Notifications from "./pages/candidat/Notifications";

// ENTREPRISE
import HomeEntreprise from "./pages/entreprise/Home";
import MesOffres from "./pages/entreprise/MesOffres";
import CandidaturesRecues from "./pages/entreprise/CandidaturesRecues";
import PublierOffre from "./pages/entreprise/PublierOffre";
import ModifierOffre from "./pages/entreprise/ModifierOffre";
import CandidatProfileView from "./pages/entreprise/CandidatProfileView";
import NotificationsEntreprise from "./pages/entreprise/Notifications";
import ProfileEntreprise from "./pages/entreprise/Profile";
import SettingsEntreprise from "./pages/entreprise/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* CANDIDAT */}
        <Route path="/candidat/home" element={<HomeCandidat />} />
        <Route path="/candidat/offres" element={<Offres />} />
        <Route path="/candidat/offres/:id" element={<OffreDetails />} />
        <Route path="/candidat/candidatures" element={<Candidatures />} />
        <Route path="/candidat/profile" element={<Profile />} />
        <Route path="/candidat/settings" element={<Settings />} />
        <Route path="/candidat/notifications" element={<Notifications />} />

        {/* ENTREPRISE */}
        <Route path="/entreprise/home" element={<HomeEntreprise />} />
        <Route path="/entreprise/mesoffres" element={<MesOffres />} />
        <Route path="/entreprise/candidaturesrecues" element={<CandidaturesRecues />} />
        <Route path="/entreprise/candidat/:id" element={<CandidatProfileView />} />
        <Route path="/entreprise/publieroffre" element={<PublierOffre />} />
        <Route path="/entreprise/notifications" element={<NotificationsEntreprise />} />
        <Route path="/entreprise/profile" element={<ProfileEntreprise />} />
        <Route path="/entreprise/settings" element={<SettingsEntreprise />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
