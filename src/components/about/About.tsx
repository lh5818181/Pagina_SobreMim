// src/components/About.tsx
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <motion.section
      className="about-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="section-title">Sobre Mim</h2>
      <p>
        Sou um desenvolvedor full-stack apaixonado por criar aplicações inovadoras e escaláveis. 
        Tenho experiência com diversas tecnologias, incluindo **React, TypeScript, Node.js e bancos de dados**.
      </p>
      <p>
        Além do desenvolvimento, também me interesso por **UI/UX Design**, 
        buscando sempre interfaces intuitivas e agradáveis. Meu foco é transformar ideias em 
        soluções funcionais e eficientes.
      </p>
    </motion.section>
  );
};

export default About;
