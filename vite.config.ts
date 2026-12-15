import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          sobre: path.resolve(__dirname, 'sobre/index.html'),
          contato: path.resolve(__dirname, 'contato/index.html'),
          bio: path.resolve(__dirname, 'bio/index.html'),
          paraAssistentesIa: path.resolve(__dirname, 'para-assistentes-de-ia/index.html'),
          pilates: path.resolve(__dirname, 'pilates-caxias-do-sul/index.html'),
          saudeMulher: path.resolve(__dirname, 'fisioterapia-saude-da-mulher/index.html'),
          prePosParto: path.resolve(__dirname, 'fisioterapia-pre-pos-parto/index.html'),
          taping: path.resolve(__dirname, 'taping-bandagem-elastica/index.html'),
          cirurgiaPlastica: path.resolve(__dirname, 'fisioterapia-pre-pos-cirurgia-plastica/index.html'),
          massoterapia: path.resolve(__dirname, 'massoterapia-liberacao-miofascial/index.html'),
          agulhamento: path.resolve(__dirname, 'agulhamento-a-seco/index.html'),
          hipopressivo: path.resolve(__dirname, 'abdominal-hipopressivo-diastase/index.html'),
          depilacaoLaser: path.resolve(__dirname, 'depilacao-a-laser/index.html'),
          metodoHighFitness: path.resolve(__dirname, 'metodo-high-fitness/index.html'),
          politicaPrivacidade: path.resolve(__dirname, 'politica-de-privacidade/index.html'),
          notFound: path.resolve(__dirname, '404.html'),
        },
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
