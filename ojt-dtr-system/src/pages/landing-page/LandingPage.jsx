import { useNavigate } from "react-router";
import Header from "../../components/landing-page/Header";
import Hero from "../../components/landing-page/Hero";


export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <>
    <Header />
    <Hero />
    </>
  )
}