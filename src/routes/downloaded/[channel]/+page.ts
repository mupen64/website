import { downloadUrls } from '#lib/helpers/RepackDownloadHelper.ts';

export const entries = () => Object.keys(downloadUrls).map((channel) => ({ channel }));
