import type { LayoutServerLoad } from './$types';
import { getDocsSearchIndex } from '#lib/server/docs.ts';

export const load: LayoutServerLoad = async () => ({
	docs_search: await getDocsSearchIndex()
});
