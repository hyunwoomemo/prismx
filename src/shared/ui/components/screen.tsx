import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenProps {
  scroll?: boolean;
  children: React.ReactNode;
  padding?: number;
}

const Container = ({
  children,
  padding = 0,
}: {
  children: React.ReactNode;
  padding?: number;
}) => {
  const { top } = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: top, padding }]}>
      {children}
    </View>
  );
};

const Screen = ({ scroll = false, children, padding }: ScreenProps) => {
  if (scroll) {
    return (
      <ScrollView>
        <Container padding={padding}>{children}</Container>
      </ScrollView>
    );
  }

  return <Container padding={padding}>{children}</Container>;
};
export default Screen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
