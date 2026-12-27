import { Routes, Route, Navigate } from "react-router-dom";
import "./site/site.css";
import { Header, TabBar, Footer } from "./site/ui";
import { Home, Directory, BusinessDetail, KinIndex, KinOSIntake, TriState, Advertise, Profile, Contracting, Categories, Faq } from "./site/pages";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contracting" element={<Contracting />} />
        <Route path="/results" element={<Directory />} />
        <Route path="/business/:slug" element={<BusinessDetail />} />
        <Route path="/kin-index" element={<KinIndex />} />
        <Route path="/kinos-intake" element={<KinOSIntake />} />
        <Route path="/tri-state" element={<TriState />} />
        <Route path="/advertise" element={<Advertise />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <TabBar />
    </>
  );
}
