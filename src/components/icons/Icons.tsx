import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import './iconsModules.css';

// Definição do tipo correto para os ícones
interface SocialIcon {
  name: string;
  Icon: React.ComponentType<{ size?: string | number }>;
  link: string;
}

// Agora os ícones têm um tipo explícito
const icons: SocialIcon[] = [
  { name: 'WhatsApp', Icon: FaWhatsapp, link: 'https://wa.me/5581999429143' },
  { name: 'Instagram', Icon: FaInstagram, link: 'https://www.instagram.com/devriqueoliver/' },
  { name: 'Gmail', Icon: FaEnvelope, link: 'mailto:lh5818181@gmail.com' },
  { name: 'LinkedIn', Icon: FaLinkedin, link: 'https://www.linkedin.com/in/luis-henrique-76245231a/' },
  { name: 'GitHub', Icon: FaGithub, link: 'https://github.com/lh5818181' }
];

const Icons: React.FC = () => {
  return (
    <motion.div
      className="icons"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {icons.map(({ name, Icon, link }) => (
        <motion.a
          key={name}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-button"
          whileHover={{ scale: 1.2 }}
        >
          {React.createElement(Icon, { size: 30 })} 
        </motion.a>
      ))}
    </motion.div>
  );
};

export default Icons;
