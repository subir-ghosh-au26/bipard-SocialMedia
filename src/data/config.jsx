import { FaFacebook, FaInstagram, FaLinkedin, FaGlobe } from 'react-icons/fa';

const XLogo = ({ size = 24, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={style}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

import logoFile from '../assets/logo.png';

export const orgConfig = {
  name: "Bihar Institute of Public Administration & Rural Development",
  description: "Connect with us through our social media links below!",
  avatar: logoFile,
  links: [
    { 
      id: 1, 
      label: "Visit Website", 
      url: "https://bipard.bihar.gov.in/", 
      icon: <FaGlobe />, 
      color: "#333" 
    },
    { 
      id: 2, 
      label: "Instagram", 
      url: "https://www.instagram.com/bipard_gaya_jee?igsh=MWJiN3B0eGJpNXdicA==", 
      icon: <FaInstagram />, 
      color: "#E1306C" 
    },
    { 
      id: 3, 
      label: "LinkedIn", 
      url: "https://www.linkedin.com/company/bipard-bihar-institute-of-public-administration-rural-development-bipard-gaya/?viewAsMember=true", 
      icon: <FaLinkedin />, 
      color: "#0077b5" 
    },
    { 
      id: 4, 
      label: "X", 
      url: "https://x.com/BipardGaya", 
      icon: <XLogo size={24} style={{ verticalAlign: 'middle' }} />, 
      color: "#020202ff" 
    },
    { 
      id: 5, 
      label: "Facebook", 
      url: "https://www.facebook.com/bipard/", 
      icon: <FaFacebook />, 
      color: "#1DA1F2" 
    },
  ]
};