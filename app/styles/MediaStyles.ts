import { StyleManager } from "../utils/StyleManager";

import themeColors from "./ThemeColors";

{
	StyleManager.register
	(
		{
			mediaWrapper:
			{
				width: "100%",

				justifyContent: "space-between",

				paddingVertical: 45,
				paddingHorizontal: 25
			}
		}
	);
}

{
	StyleManager.register
	(
		{
			media_formWrapper:
			{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",

				paddingHorizontal: 45,
				paddingVertical: 25,
				
				borderRadius: 18,
				
				boxShadow: themeColors.shadowEffect,

				backgroundColor: themeColors.secondaryBg
			}
		}
	);

	StyleManager.register
	(
		{
			media_form_categoryWrapper:
			{
				width: "100%",
				
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",

				marginBottom: 18
			},
			media_form_category_optionsWrapper:
			{
				width: "60%",

				flexDirection: "row",
				justifyContent: "center",
				gap: 12
			},
			media_form_category_option:
			{
				paddingHorizontal: 12,
				paddingVertical: 6,
				
				backgroundColor: themeColors.actionButton.defaultBg,

				border: `1px solid ${themeColors.actionButton.borderDefault}`,
				borderRadius: 12,
				boxShadow: themeColors.actionButton.shadow
			},
			media_form_category_optionSelected:
			{
				backgroundColor: themeColors.actionButton.selected.bgColor,
				border: `2px solid ${themeColors.actionButton.selected.borderColor}`
			}
		}
	);

	StyleManager.register
	(
		{
			media_fieldWrapper:
			{
				width: "100%",
				
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",

				marginBottom: 14,
			},
			media_field_textInput:
			{
				width: "60%",

				paddingHorizontal: 12,
				paddingVertical: 6,

				backgroundColor: themeColors.textField.bgColor,

				border: `1px solid ${themeColors.textField.borderColor}`,
				borderRadius: 6
			}
		}
	);

	StyleManager.register
	(
		{
			media_form_addButton:
			{
				marginTop: 12,
				paddingHorizontal: 22,
				paddingVertical: 12,

				backgroundColor: themeColors.actionButton.defaultBg,

				border: `1px solid ${themeColors.actionButton.borderDefault}`,
				borderRadius: 12,
				
				boxShadow: themeColors.actionButton.shadow
			}
		}
	);
}

{
	StyleManager.register
	(
		{
			media_tableWrapper:
			{
				height: "60%",

				display: "flex",
				flexDirection: "column",
				alignItems: "center",

				paddingHorizontal: 35,
				paddingVertical: 25,
				
				backgroundColor: themeColors.secondaryBg,

				borderRadius: 18,
				
				boxShadow: themeColors.shadowEffect,
			},
			media_table_countText:
			{
				marginBottom: 18,

				fontSize: 15,
				fontWeight: "bold"
			},
			media_table_rowWrapper_evenBg:
			{
				backgroundColor: themeColors.tableView.evenRowBg
			},
			media_table_rowWrapper_oddBg:
			{
				backgroundColor: themeColors.tableView.oddRowBg
			},
			media_table_scrollView:
			{
				width: "100%"
			},
			media_table_headerWrapper:
			{
				flexDirection: "row",
				alignItems: "center",
				paddingVertical: 12,

				backgroundColor: themeColors.tableView.headerBg,
				borderTopLeftRadius: 12,
				borderTopRightRadius: 12
			},
			media_table_headerLabel:
			{
				textAlign: "center",

				fontSize: 15,
				fontWeight: "bold"
			},
			media_table_rowWrapper:
			{
				flexDirection: "row",
				alignItems: "center",

				paddingVertical: 12,
				borderBottomWidth: 1,
				
				borderBottomColor: themeColors.textField.borderColor
			},
			media_table_rowWrapperFinal:
			{
				borderBottomWidth: 0,
				borderBottomLeftRadius: 12,
				borderBottomRightRadius: 12
			},
			media_table_cellText:
			{
				textAlign: "center",
				fontSize: 11
			},
			media_table_columnTitle: 
			{
				width: "30%",
				paddingRight: 8
			},
			media_table_columnInfo: 
			{
				width: "50%",
				paddingRight: 8
			},
			media_table_columnCategory: 
			{
				width: "20%",
				textAlign: "center"
			}
		}
	);
}
