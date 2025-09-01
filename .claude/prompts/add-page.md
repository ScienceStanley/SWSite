# Example Prompt: Adding a New Page

## Human Prompt Example

"Can you add a new 'Team' page that shows our core contributors with their photos and bios? It should match the existing SwS style and be accessible from the main navigation."

## Expected AI Response Pattern

1. **Acknowledge and plan**
   - Confirm understanding of requirements
   - List steps to be taken

2. **Create the page file**
   - Location: `src/pages/team.astro`
   - Use existing layout components
   - Apply SwS styling

3. **Structure the page**
   ```astro
   ---
   import Layout from '~/layouts/PageLayout.astro';
   import Hero from '~/components/widgets/Hero.astro';
   import Features2 from '~/components/widgets/Features2.astro';
   
   const metadata = {
     title: 'Team - Smarter with Science',
   };
   ---
   
   <Layout metadata={metadata}>
     <Hero
       tagline="Meet the Team"
       title="Scientists Building the Future"
       image={{
         src: '~/assets/images/team-hero.png',
         alt: 'SwS Team'
       }}
     />
     
     <Features2
       title="Core Contributors"
       items={teamMembers}
     />
   </Layout>
   ```

4. **Update navigation**
   - Edit `src/navigation.ts`
   - Add team link to main menu

5. **Generate hero image**
   - Use GPT-4o with SwS style prompt
   - Save to `src/assets/images/`

6. **Test the implementation**
   - Check desktop and mobile views
   - Verify navigation works
   - Run visual tests

## Key Considerations

- Always use existing Astrowind components
- Apply SwS color scheme (purple/cyan)
- Ensure mobile responsiveness
- Generate images in cyberpunk style
- Test before finalizing