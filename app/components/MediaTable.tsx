import { View, Text, FlatList, Image } from "react-native";

import { globalStyles } from "../utils/StyleManager";

function MediaTable({ items, getCategoryIcon })
{
	const renderTableHeader = () =>
	(
		<View style={globalStyles.media_table_headerWrapper}>
			<Text style={[globalStyles.standardText, globalStyles.media_table_headerLabel, globalStyles.media_table_columnTitle]}>Title</Text>
			<Text style={[globalStyles.standardText, globalStyles.media_table_headerLabel, globalStyles.media_table_columnInfo]}>Info</Text>
			<Text style={[globalStyles.standardText, globalStyles.media_table_headerLabel, globalStyles.media_table_columnCategory]}>Category</Text>
		</View>
	);
	
	return (
		<View style={globalStyles.media_tableWrapper}>
			<Text style={[globalStyles.standardText, globalStyles.media_table_countText]}>Total media items: {items.length}</Text>
			<FlatList
				style={globalStyles.media_table_scrollView}
				data={items}
				ListHeaderComponent={renderTableHeader}
				stickyHeaderIndices={[0]}
				keyExtractor={(_, idx) => idx.toString()}
				renderItem=
				{
					({ item }) =>
					(
						<View
							style=
							{
								[
									globalStyles.media_table_rowWrapper,
									items.indexOf(item) % 2 === 0 ? globalStyles.media_table_rowWrapper_evenBg : globalStyles.media_table_rowWrapper_oddBg,
									items.indexOf(item) === items.length - 1 ? globalStyles.media_table_rowWrapperFinal : null,
								]
							}
						>
							<Text style={[globalStyles.standardText, globalStyles.media_table_cellText, globalStyles.media_table_columnTitle]}>{item.title}</Text>
							<Text style={[globalStyles.standardText, globalStyles.media_table_cellText, globalStyles.media_table_columnInfo]}>{item.info}</Text>
							<Text style={[globalStyles.standardText, globalStyles.media_table_cellText, globalStyles.media_table_columnCategory]}>{getCategoryIcon(item.category)}</Text>
						</View>
					)
				}
			/>
		</View>
	);
}

export default MediaTable;
