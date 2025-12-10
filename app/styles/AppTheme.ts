import { StyleManager } from "../utils/StyleManager";

import themeColors from "./ThemeColors";

StyleManager.register
(
	{
		mainContainer:
		{
			width: '100%',
			height: '100%',

			justifyContent: 'center',
			alignItems: 'center',

			backgroundColor: themeColors.primaryBg
		},
		standardText:
		{
			color: themeColors.primaryText
		}
	}
);
