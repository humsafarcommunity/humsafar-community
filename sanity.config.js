import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas/index.js';
import { RemoveAction } from './sanity/actions/RemoveAction.js';
import { humsafarTheme } from './sanity/theme.js';

// Lists where every item can be removed with the red Remove button
const REMOVABLE = ['tour', 'blog', 'banner', 'destination', 'review', 'video', 'lead'];

export default defineConfig({
  basePath: '/admin',
  projectId: 'fghdctku',
  dataset: 'production',
  title: 'Humsafar CMS',
  theme: humsafarTheme,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website Content')
          .items([
            // Singleton for Branding
            S.listItem()
              .title('Global Branding')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Global Branding')
              ),
            // Singleton for SEO
            S.listItem()
              .title('SEO & Metadata')
              .id('seoSettings')
              .child(
                S.document()
                  .schemaType('seoSettings')
                  .documentId('seoSettings')
                  .title('SEO & Metadata')
              ),
            // Singleton for the About Us page
            S.listItem()
              .title('About Us Page')
              .id('aboutPage')
              .child(
                S.document()
                  .schemaType('aboutPage')
                  .documentId('aboutPage')
                  .title('About Us Page')
              ),
            S.divider(),
            // Manual list to avoid resolution errors
            S.documentTypeListItem('tour').title('Tour Packages'),
            S.documentTypeListItem('blog').title('Blog Posts'),
            S.documentTypeListItem('banner').title('Hero Banners'),
            S.documentTypeListItem('destination').title('Destination Cards'),
            S.divider(),
            S.listItem()
              .title('Qualified organic Manali leads')
              .id('qualified-organic-manali-leads')
              .child(
                S.documentList()
                  .title('Qualified organic Manali leads')
                  .schemaType('lead')
                  .filter('_type == "lead" && qualification == "qualified" && acquisitionChannel == "organic" && (trip match "*manali*" || page match "*manali*" || landingPage match "*manali*" || destination match "*manali*")')
                  .defaultOrdering([{ field: 'qualifiedAt', direction: 'desc' }])
              ),
            S.listItem()
              .title('Leads awaiting qualification')
              .id('leads-awaiting-qualification')
              .child(
                S.documentList()
                  .title('Leads awaiting qualification')
                  .schemaType('lead')
                  .filter('_type == "lead" && (!defined(qualification) || qualification == "pending")')
                  .defaultOrdering([{ field: 'createdAt', direction: 'desc' }])
              ),
            S.documentTypeListItem('lead').title('All leads (callback requests)'),
            S.documentTypeListItem('review').title('Reviews'),
            S.documentTypeListItem('video').title('Videos (homepage)'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Filter out singleton types from "Create new" menu
    templates: (prev) =>
      prev.filter((template) => !['siteSettings', 'seoSettings', 'aboutPage'].includes(template.id)),
  },
  document: {
    // For singleton types, hide the "Duplicate" and "Delete" actions; other lists get a red Remove button
    actions: (prev, { schemaType }) => {
      if (['siteSettings', 'seoSettings', 'aboutPage'].includes(schemaType)) {
        return prev.filter(({ action }) => !['delete', 'duplicate', 'unpublish'].includes(action));
      }
      if (REMOVABLE.includes(schemaType)) {
        // Swap Sanity's plain Delete for our red Remove button (with a confirm step)
        return [...prev.filter(({ action }) => action !== 'delete'), RemoveAction];
      }
      return prev;
    },
  },
});
