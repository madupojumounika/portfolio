import { fileURLToPath } from 'node:url';

export default {
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        projects: fileURLToPath(new URL('./html/projects.html', import.meta.url)),
        experience: fileURLToPath(new URL('./html/experience.html', import.meta.url)),
        notFound: fileURLToPath(new URL('./html/404.html', import.meta.url))
      }
    }
  }
};
