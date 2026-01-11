
import React, { ReactElement, Ref } from "react";
import { View, TextInput, StyleSheet, TextInputProps, Text } from "react-native";

const AppTextInput = (props : TextInputProps & {
            ref?: Ref<TextInput>; 
            style?: object | object[] | string;
            error?: string | undefined;
            touched?: boolean; 
            icon?: (color:string, style: any) => ReactElement;
            placeholderTextColor?: string,
         
          }) => {

      const { icon, placeholder, placeholderTextColor="#FFDC94", error, touched, style, 
            autoComplete = "off", autoCorrect = false, autoCapitalize = "none", ref, ...rest} = props;

      const color = touched && error ? "red" : "#ffa500";
        return (
          <View style={{width:"100%", alignItems:"center"}}>
            <View style={styles.inputContainer}>
              {icon && icon(color, styles.icon)}
              <TextInput
                ref={ref}
                style={[styles.textInput, style]}
                placeholder={placeholder}
                placeholderTextColor={placeholderTextColor}
                autoComplete={autoComplete}
                autoCorrect={autoCorrect}
                autoCapitalize="none"

                {...rest}
              />
            </View>
            {touched && error && (
              <Text style={styles.errorText}>{error}</Text>
            )}
          </View>
        );
  };


export default AppTextInput;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderWidth: 1,
    borderColor: "#ffa500",
    borderRadius: 8,
    paddingHorizontal: 5,
  },
  textInput: {
    fontFamily: "AppFont",
    flex: 1,
    color: "#ffa500",
  },
  errorText: {
    fontFamily: "AppFont",
    color: "red",
    marginTop: 4,
    fontSize: 12,
    textAlign: "left",
    width: "90%",
  },
  icon: {
  
    marginHorizontal: 10,
 
  },
});

