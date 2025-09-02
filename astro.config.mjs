import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { viewTransitions } from "astro-vtbot/starlight-view-transitions";
import starlightScrollToTop from 'starlight-scroll-to-top'
import starlightSidebarTopics from 'starlight-sidebar-topics'

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            plugins: [
                viewTransitions(),
                starlightSidebarTopics([
                    {
                        label: 'Documentación',
                        icon: 'open-book',
                        link: '/primeros-pasos/introduccion-a-fabric-y-desarrollo-de-mods',
                        items: [
                            { label: 'Primeros Pasos', autogenerate: { directory: 'primeros-pasos' } },
                        ],
                    },
                    {
                        label: 'Starlight docs',
                        icon: 'starlight',
                        link: 'https://starlight.astro.build',
                    },
                ]),
                starlightScrollToTop({
                    position: 'right',
                    tooltipText: 'Volver arriba',
                    showTooltip: true,
                    smoothScroll: true,
                    threshold: 20,
                    svgPath: 'M5 15L12 8L19 15',
                    svgStrokeWidth: 1,
                    borderRadius: '50',
                    showProgressRing: true,
                    progressRingColor: '#EBCB90',
                })
            ],
            title: 'Documentación de Fabric',
            favicon: '/favicon.png',
            logo: { src: './src/assets/logo.png', },
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Neipth/doc-fabric-es' }],
            defaultLocale: 'root', // optional
            components: {
                Sidebar: './src/components/Sidebar.astro',
            },
            locales: {
                root: {
                    label: 'Español',
                    lang: 'es',
                },
            }
        })
    ],
});
