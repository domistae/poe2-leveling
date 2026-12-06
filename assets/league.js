/*
 * League content on the act pages: the one place to change for a new season.
 *
 * Name the current league(s) here; the act pages then mark league-only content
 * with data-league="<key>". Everything with that key is drawn in the league
 * burgundy and can be hidden with the "League" button.
 *
 *   A league-only note (a tip about the league mechanic in a zone). The label
 *   "<name> only" is added for you:
 *       <div class="note league" data-league="conquerors">Text…</div>
 *
 *   A league-only step (something to do or tick off). The tag "<short>" is put
 *   in front of the text for you. Give it an id "<key>-<n>" (conquerors-1,
 *   conquerors-2, … unique on the page; lowercase letters, digits and - only,
 *   or saved ticks are dropped), never a plain number:
 *       <div class="step league" data-league="conquerors" data-step="conquerors-1"><div class="step-check"><div class="checkbox"></div></div>
 *           <div class="step-content">Text…</div></div>
 *
 *   Put either one in the zone where it happens, among that zone's steps.
 *
 *   New league   → add { key: { name, short } } here, then write its notes and
 *                  steps with that key. short (optional) is the step tag.
 *   League ended → delete its line here. Its notes and steps disappear from
 *                  every page at once; remove them from the HTML whenever
 *                  convenient, and summarise the league under "Previous leagues"
 *                  in poe2_league_guide.html.
 *   No league    → leave the list empty. The League button hides itself, as it
 *                  does on any page without league content.
 *
 * Colours: the --a-league-* tokens at the top of assets/act.css.
 */
window.POE2_LEAGUES = {
    'conquerors': { name: 'Conquerors of Wraeclast', short: 'Conquerors' }
};
