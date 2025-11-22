
{/*
    Dit component kan je overal gebruiken. 
    Het neemt props zoals iconName, placeholder, value, onChangeText, onBlur, enz. en rendert een gestylede TextInput met een icoon.
*/}
// AppTextInput.tsx
import React, { forwardRef } from "react";
import { View, TextInput, StyleSheet, TextInputProps, Text } from "react-native";
import { Entypo as Icon } from "@expo/vector-icons";

interface AppTextInputProps extends TextInputProps {
  iconName: React.ComponentProps<typeof Icon>["name"];              // icoon dat je wilt tonen
  error?: string | null;         // foutmelding van Formik
  touched?: boolean;             // of het veld aangeraakt is
}

const AppTextInput = forwardRef<TextInput, AppTextInputProps>(
  ({ iconName, placeholder, placeholderTextColor="#FFDC94", style, error, touched, ...props }, ref) => {
    return (
      <View style={{width:"100%", alignItems:"center"}}>
        <View style={styles.inputContainer}>
          <Icon name={iconName} size={24} color="#ffa500" style={{marginHorizontal: 10}}/>
          <TextInput
            ref={ref}
            style={[styles.textInput, style]}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            {...props}
          />
        </View>
        {touched && error && (
          <Text style={styles.errorText}>{error}</Text>
        )}
      </View>
    );
  }
);

export default AppTextInput;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderWidth: 1,
    borderColor: "#ffa500",
    borderRadius: 8,
    width: "60%",
  },
  textInput: {
    flex: 1,
    color: "#ffa500",
  },
  errorText: {
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
    width: "60%",
  },
});

