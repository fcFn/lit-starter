import { esbuildPlugin } from '@web/dev-server-esbuild';

export default {
    nodeResolve: true,
    watch: true,
    appIndex: "src/index.html",
    plugins: [esbuildPlugin({ ts: true, target: 'auto' })],
};
