import { StyleSheet, Text as AnaText, TextInput as AnaTextInput } from 'react-native';

const fontlar = {
    '300': 'Farro-Light',
    '500': 'Farro-Medium',
    '600': 'Farro-Medium',
    '700': 'Farro-Bold',
    bold: 'Farro-Bold',
};

// Stildeki kalınlığa göre doğru Farro dosyasını seçer.
function fontSec(style) {
    const stil = StyleSheet.flatten(style) || {};
    return {
        fontFamily: stil.fontFamily || fontlar[stil.fontWeight] || 'Farro-Regular',
        fontWeight: 'normal',
    };
}

export function Text({ style, ...digerleri }) {
    return <AnaText {...digerleri} style={[style, fontSec(style)]} />;
}

export function TextInput({ style, ...digerleri }) {
    return <AnaTextInput {...digerleri} style={[style, fontSec(style)]} />;
}