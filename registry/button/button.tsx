import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'default' | 'outline';
};

export function Button({ title, onPress, variant = 'default' }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.base,
        variant === 'default' && styles.default,
        variant === 'outline' && styles.outline,
      ]}>
      <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  default: {
    backgroundColor: '#111827',
  },
  outline: {
    borderWidth: 1,
    borderColor: '#111827',
  },
  text: {
    color: 'white',
    fontWeight: '600',
  },
  outlineText: {
    color: '#111827',
  },
});
