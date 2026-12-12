// The AI Jargon Dictionary's sort toggle is a CSS-only radio group in Ada's
// markup: <input type="radio" name="jargon-sort" id="jargon-sort-<order>">,
// with the orders alpha, date-asc and date-desc. Shared by the content engine
// (which picks the default) and the client (which mirrors the choice to the URL).
export const JARGON_SORT_GROUP = "jargon-sort";
export const JARGON_SORT_DEFAULT = "date-desc";
export const JARGON_SORT_PARAM = "sort";
