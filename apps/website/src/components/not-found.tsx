import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';

import { homeLinks, layoutOptions } from '../layout-options';
import { SiteFooter } from './site-footer';

export function NotFound() {
  return (
    <HomeLayout {...layoutOptions} links={homeLinks} className="min-h-dvh">
      <div data-not-found="" className="flex flex-1 flex-col py-12">
        <DefaultNotFound />
      </div>
      <SiteFooter />
    </HomeLayout>
  );
}
