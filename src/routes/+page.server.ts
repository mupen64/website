import { getHomePageData } from '#lib/server/home.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => getHomePageData();
