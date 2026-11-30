import { games } from "./games.js";
import { gameCards } from "./gamecards.js";
import { setupNav, showView } from "./views.js";
import { setupFilter } from "./filter.js";
import { setupTabs } from "./tabs.js";
import { setupHero } from "./detail.js";
import { setupTheme } from "./theme.js";

gameCards(games);
setupNav();
showView("games");
setupFilter();
setupTabs();
setupHero();
setupTheme();