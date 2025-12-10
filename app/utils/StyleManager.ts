import { ViewStyle, TextStyle, ImageStyle, StyleSheet } from "react-native";

type StyleDefinitions<T> = {[P in keyof T]: ViewStyle | TextStyle | ImageStyle};

export const globalStyles: any = {}; 

class StyleManager
{
	static register<T extends StyleDefinitions<T>>(styleObject: T): boolean
	{
		const processedStyles: ReturnType<typeof StyleSheet.create> = StyleSheet.create(styleObject);
		Object.assign(globalStyles, processedStyles);
		return true;
	}
}

export { StyleManager };
