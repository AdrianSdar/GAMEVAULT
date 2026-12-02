//Calls different methods and starts the program.

import { setupNav, showView } from "./views.js";
import { setupFilter } from "./filter.js";
import { setupTabs } from "./tabs.js";
import { setupHero } from "./detail.js";
import { setupTheme } from "./theme.js";
import { setupContact } from "./contact.js";

setupNav();
showView("games");
setupFilter();
setupTabs();
setupHero();
setupTheme();
setupContact();