import { useState, useCallback } from "react";

import { View } from "react-native";

import AddMediaForm from "./AddMediaForm";
import MediaTable from "./MediaTable";

import { globalStyles } from "../utils/StyleManager"

const availableCategories = ["Movie", "Show"];
const initialMediaData =
[
	{ category: "Movie", title: "The Shawshank Redemption", info: "Two imprisoned men bond over years, finding redemption through acts of common decency" },
	{ category: "Show", title: "The Office", info: "A mockumentary on a group of office workers, where the workday consists of ego clashes and inappropriate behavior" },
	{ category: "Movie", title: "Forrest Gump", info: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man" },
	{ category: "Show", title: "Friends", info: "Follows the personal and professional lives of six twenty to thirty-something friends living in Manhattan" },
	{ category: "Movie", title: "The Godfather", info: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son" },
	{ category: "Show", title: "Sherlock", info: "A modern update finds the famous detective and his doctor partner solving crime in 21st century London" },
	{ category: "Movie", title: "Avatar", info: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders" },
	{ category: "Show", title: "The Witcher", info: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked" },
	{ category: "Movie", title: "Titanic", info: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious ill-fated ship" },
	{ category: "Show", title: "The Mandalorian", info: "The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic" }
];

function MediaCollection()
{
	const [mediaItems, setMediaItems] = useState(initialMediaData);

	const getCategoryIcon = useCallback
	(
		(category) =>
		{
			switch (category)
			{
				case "Movie": { return "🎥"; }
				case "Show": { return "📺"; }
				default: { return "Unknown category"; }
			}
		},
		[availableCategories]
	);

	return (
		<View style={globalStyles.mediaWrapper}>
			<AddMediaForm updateMedia={setMediaItems} categories={availableCategories} getCategoryIcon={getCategoryIcon} />
			<MediaTable items={mediaItems} getCategoryIcon={getCategoryIcon} />
		</View>
	);
}

export default MediaCollection;
