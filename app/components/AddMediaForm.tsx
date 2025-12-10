import { useState } from "react";

import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";

import { globalStyles } from "../utils/StyleManager";

function AddMediaForm({ updateMedia, categories, getCategoryIcon })
{
	const [category, setCategory] = useState("");
	const [title, setTitle] = useState("");
	const [info, setInfo] = useState("");

	const handleSubmit = () =>
	{
		if (category === "" || title === "" || info === "") { Alert.alert("Warning", "All fields must be filled"); return; }

		updateMedia(prev => [...prev, { category, title, info }]);

		setTitle("");
		setInfo("");
	}

	return (
		<View style={globalStyles.media_formWrapper}>
			<View style={globalStyles.media_form_categoryWrapper}>
				<Text style={globalStyles.standardText}>Category:</Text>
				
				<View style={globalStyles.media_form_category_optionsWrapper}>
					{
						categories.map
						(
							(availableCategory, idx) =>
							(
								<TouchableOpacity
									style={[globalStyles.media_form_category_option, (category === availableCategory ? globalStyles.media_form_category_optionSelected : null)]}
									key={idx} onPress={() => setCategory(availableCategory)}>
									<Text>{`${getCategoryIcon(availableCategory)} ${availableCategory}`}</Text>
								</TouchableOpacity>
							)
						)
					}
				</View>
			</View>

			<View style={globalStyles.media_fieldWrapper}>
				<Text style={globalStyles.standardText}>Title:</Text>
				<TextInput style={globalStyles.media_field_textInput} value={title} onChangeText={setTitle}/>
			</View>

			<View style={globalStyles.media_fieldWrapper}>
				<Text style={globalStyles.standardText}>Info:</Text>
				<TextInput style={globalStyles.media_field_textInput} value={info} onChangeText={setInfo}/>
			</View>

			<TouchableOpacity onPress={handleSubmit} style={globalStyles.media_form_addButton}>
				<Text>Add Media</Text>
			</TouchableOpacity>
		</View>
	)
}

export default AddMediaForm;
