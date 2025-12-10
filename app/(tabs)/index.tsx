import "../utils/InitializeStyles";

import { View } from "react-native";

import MediaCollection from "../components/MediaCollection";

import { globalStyles } from "../utils/StyleManager";

export default function HomeScreen()
{
  return (
    <View style={globalStyles.mainContainer}>
		<MediaCollection/>
    </View>
  );
}
